// 等待页面加载完成
let cachedFollowings = null
let isProcessing = false
let deletePromptElement = null

// --- 随机观看功能逻辑 ---
if (
  window.location.host === "space.bilibili.com" &&
  window.location.href.includes("bili_loose_random=true")
) {
  console.log("B站稍后再看助手：正在执行随机观看...")

  const tryClickVideo = () => {
    // 查找视频链接
    // 适配新旧版空间页
    const links = Array.from(document.querySelectorAll('a[href*="/video/BV"]'))
      .filter((a) => !a.href.includes("#reply")) // 排除评论区链接
      .filter((a) => a.innerText.trim().length > 0) // 必须有标题
      // 排除一些侧边栏推荐
      .filter((a) => {
        const rect = a.getBoundingClientRect()
        return rect.width > 0 && rect.height > 0
      })

    // 去重
    const uniqueLinks = [...new Set(links.map((a) => a.href))]

    if (uniqueLinks.length > 0) {
      const randomLink =
        uniqueLinks[Math.floor(Math.random() * uniqueLinks.length)]
      console.log("找到视频，准备跳转:", randomLink)
      window.location.href = randomLink
      return true
    }
    return false
  }

  // 尝试多次，等待页面加载
  let attempts = 0
  const interval = setInterval(() => {
    attempts++
    if (tryClickVideo()) {
      clearInterval(interval)
    } else if (attempts > 40) {
      // 20秒后放弃
      clearInterval(interval)
      console.log("未能找到视频链接")
      alert("未能找到视频，可能是页面加载过慢或该UP主没有视频。")
    }
  }, 500)
}

// --- 稍后再看清理逻辑 ---
// 防抖函数
function debounce(func, wait) {
  let timeout
  return function (...args) {
    clearTimeout(timeout)
    timeout = setTimeout(() => func.apply(this, args), wait)
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  // 仅在稍后再看页面执行清理逻辑
  if (!window.location.href.includes("watchlater")) return

  console.log("B站稍后再看插件已加载")

  // 检查扩展是否正常运行
  try {
    const settings = await chrome.storage.sync.get(["autoDelete"])
    if (!settings.autoDelete) {
      console.log("自动删除功能未开启")
      return
    }
  } catch (err) {
    console.error("扩展上下文失效，无法访问存储:", err)
    return
  }

  // 预加载关注列表
  cachedFollowings = await getFollowings()
  if (!cachedFollowings) {
    console.log("未能获取关注列表，停止运行")
    return
  }
  console.log(`已获取关注列表，共 ${cachedFollowings.length} 人`)

  // 初始检查
  checkVideos()

  // 监听 DOM 变化 (防抖)
  const debouncedCheck = debounce(() => {
    checkVideos()
  }, 1000)

  const observer = new MutationObserver((mutations) => {
    let shouldCheck = false
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        shouldCheck = true
        break
      }
    }
    if (shouldCheck) {
      debouncedCheck()
    }
  })

  // 观察整个 body，因为列表可能在任何地方动态加载
  observer.observe(document.body, { childList: true, subtree: true })
})

// 检查视频列表
async function checkVideos() {
  if (isProcessing) return
  isProcessing = true

  try {
    // 支持多种选择器，适配不同版本的B站界面
    const selectors = [
      '[class*="bili-video-card"]', // 新版通用卡片
      ".av-item", // 旧版列表项
      ".video-card-reco", // 推荐流卡片
      ".bili-watch-later-item", // 稍后再看专用
      ".small-item", // 小卡片
      // 'div[class*="card"]', // 泛用匹配 - 移除以防误判
    ]

    // 收集所有可能的视频卡片
    let videoItems = []
    selectors.forEach((sel) => {
      const items = document.querySelectorAll(sel)
      if (items.length > 0) {
        videoItems = [...videoItems, ...Array.from(items)]
      }
    })

    // 去重 (根据 DOM 引用)
    videoItems = [...new Set(videoItems)]

    // 过滤嵌套元素（防止父子元素同时被选中导致重复计数）
    videoItems = videoItems.filter((item) => {
      return !videoItems.some(
        (parent) => parent !== item && parent.contains(item)
      )
    })

    if (videoItems.length === 0) {
      return
    }

    await handleVideos(videoItems)
  } finally {
    isProcessing = false
  }
}

// 处理视频列表
async function handleVideos(videoItems) {
  if (!cachedFollowings) {
    cachedFollowings = await getFollowings()
    if (!cachedFollowings) return
  }

  const toDeleteItems = []

  videoItems.forEach((item) => {
    // 即使已经标记过，也要重新检查（应对虚拟列表节点复用）
    let shouldDelete = false

    // 尝试查找UP主链接
    // 1. 常规查找
    let upLink = item.querySelector(
      '[class*="author"] a, [class*="up-name"] a, a[href*="/space/"]'
    )

    // 2. 如果没有直接链接，尝试找文本节点并向上查找
    if (!upLink) {
      // 有些旧版界面结构比较深
      const links = item.querySelectorAll("a")
      for (const link of links) {
        if (link.href && link.href.includes("space.bilibili.com")) {
          upLink = link
          break
        }
      }
    }

    if (upLink) {
      // 提取 UID
      const match =
        upLink.href.match(/\/space\.bilibili\.com\/(\d+)/) ||
        upLink.href.match(/\/space\/(\d+)/)
      const upMid = match?.[1]

      if (upMid && cachedFollowings.includes(upMid)) {
        shouldDelete = true
      }
    }

    if (shouldDelete) {
      toDeleteItems.push(item)
      // 标记该元素已被选中，避免重复添加视觉效果
      item.dataset.biliToolChecked = "true"
      // 添加高亮效果方便用户预览
      item.style.opacity = "0.5"
      item.style.border = "2px solid #FB7299"
    } else {
      // 清除状态（针对虚拟列表复用）
      if (item.dataset.biliToolChecked) {
        delete item.dataset.biliToolChecked
        item.style.opacity = ""
        item.style.border = ""
      }
    }
  })

  // 更新提示框
  if (
    toDeleteItems.length > 0 ||
    (deletePromptElement && document.body.contains(deletePromptElement))
  ) {
    console.log("发现需要删除的视频:", toDeleteItems.length)
    showDeletePrompt(toDeleteItems)
  }
}

// 显示删除提示
function showDeletePrompt(items) {
  // 如果提示框已存在，更新数字即可
  if (deletePromptElement && document.body.contains(deletePromptElement)) {
    const countSpan = document.getElementById("bili-tools-count")
    if (countSpan) {
      // 获取当前已有的待删除列表（合并新旧）
      // 这里为了简化，我们只更新数字，实际点击删除时会重新扫描页面上所有标记的元素
      const currentMarked = document.querySelectorAll(
        '[data-bili-tool-checked="true"]'
      )
      countSpan.textContent = currentMarked.length
    }
    return
  }

  const prompt = document.createElement("div")
  deletePromptElement = prompt
  prompt.id = "bilibili-tools-prompt"
  prompt.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: #fff;
    border: 2px solid #FB7299;
    border-radius: 8px;
    padding: 15px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 999999;
    font-size: 14px;
    color: #333;
    transition: all 0.3s;
  `

  // 获取当前所有标记的数量
  const initialCount = document.querySelectorAll(
    '[data-bili-tool-checked="true"]'
  ).length

  prompt.innerHTML = `
    <h4 style="margin-top:0;margin-bottom:10px;color:#FB7299;">
      发现 <span id="bili-tools-count" style="font-weight:bold;">${initialCount}</span> 个已关注UP主视频
    </h4>
    <div style="display:flex;gap:10px;">
      <button id="confirm-delete" style="flex:1;padding:8px 12px;background:#FB7299;color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:bold;">一键清理</button>
      <button id="cancel-delete" style="flex:1;padding:8px 12px;background:#f4f4f4;color:#666;border:none;border-radius:4px;cursor:pointer;">取消</button>
    </div>
  `
  document.body.appendChild(prompt)

  document
    .getElementById("confirm-delete")
    .addEventListener("click", async () => {
      const btn = document.getElementById("confirm-delete")
      btn.textContent = "准备中..."
      btn.disabled = true

      // 0. 尝试点击“批量管理”按钮
      console.log("正在寻找“批量管理”按钮...")
      const allButtons = Array.from(
        document.querySelectorAll(
          'button, div[role="button"], span[role="button"], .bili-btn'
        )
      )
      const manageBtn = allButtons.find(
        (b) => b.textContent.trim() === "批量管理"
      )

      if (manageBtn) {
        console.log("找到“批量管理”按钮，点击进入批量模式")
        manageBtn.click()
        await new Promise((r) => setTimeout(r, 500)) // 等待界面刷新
      } else {
        console.log("未找到“批量管理”按钮，可能是已在编辑模式或无需点击")
      }

      // 重新获取所有标记的元素
      const allMarkedItems = document.querySelectorAll(
        '[data-bili-tool-checked="true"]'
      )
      let selectedCount = 0
      let manualDeletedCount = 0

      // 1. 遍历并操作
      for (const item of allMarkedItems) {
        try {
          // 优先尝试勾选复选框
          // 目标：找到控制勾选状态的那个 .bili-card-checkbox 容器
          const checkboxContainer = item.querySelector(".bili-card-checkbox")

          if (checkboxContainer) {
            console.log("找到复选框容器:", checkboxContainer)

            // 检查是否已勾选 (根据用户提供的 class 变化)
            const isChecked = checkboxContainer.classList.contains(
              "bili-card-checkbox--checked"
            )

            if (!isChecked) {
              console.log("执行勾选操作...")

              // 策略：全方位点击
              // 1. 点击容器本身
              checkboxContainer.click()

              // 2. 点击可能存在的遮罩层 (overlay)
              const overlay = item.querySelector(".bili-card-checkbox-overlay")
              if (overlay) {
                console.log("点击遮罩层")
                overlay.click()
                // 模拟原生点击事件 (有时 .click() 不够)
                overlay.dispatchEvent(
                  new MouseEvent("click", {
                    bubbles: true,
                    cancelable: true,
                    view: window,
                  })
                )
              }

              // 3. 点击内部图标 (inner)
              const inner = checkboxContainer.querySelector(
                ".bili-card-checkbox__inner"
              )
              if (inner) inner.click()

              selectedCount++
            } else {
              console.log("该项已勾选，跳过")
              selectedCount++
            }
            continue // 成功处理，进入下一个
          } else {
            // 备选：如果没有找到标准容器，尝试找 overlay
            const overlay = item.querySelector(".bili-card-checkbox-overlay")
            if (overlay) {
              console.log("未找到容器，直接点击遮罩层")
              overlay.click()
              selectedCount++
              continue
            }
            // DEBUG: 打印找不到复选框时的 item 结构
            console.log("❌ 未找到复选框。当前 Item HTML:", item.outerHTML)
          }

          // 如果没有复选框，回退到单个删除逻辑 (旧版或特殊卡片)
          console.log("未找到复选框，尝试单个删除逻辑")

          // 模拟悬停
          item.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }))
          item.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }))
          await new Promise((r) => setTimeout(r, 100))

          let delBtn = item.querySelector(
            '.btn-del, .close, .action-delete, .bili-watch-later-item__close, [class*="delete"], [class*="remove"]'
          )
          if (!delBtn)
            delBtn = item.querySelector('[title="移除"], [title="删除"]')

          if (delBtn) {
            delBtn.click()
            manualDeletedCount++
            // 确认弹窗
            await new Promise((r) => setTimeout(r, 50))
            const confirmBtn = document.querySelector(
              ".bili-modal__footer .primary, .modal-footer .btn-primary"
            )
            if (confirmBtn) confirmBtn.click()
          } else {
            // 尝试更多菜单
            const moreBtn = item.querySelector(
              ".more-btn, .action-more, .bili-video-card__action--more, .iconfont.icon-more"
            )
            if (moreBtn) {
              moreBtn.click()
              await new Promise((r) => setTimeout(r, 200))
              const menuItems = document.querySelectorAll(
                ".dropdown-item, .bili-dropdown__item, .bili-menu-item"
              )
              for (let i = menuItems.length - 1; i >= 0; i--) {
                if (
                  menuItems[i].textContent.includes("删除") ||
                  menuItems[i].textContent.includes("移除")
                ) {
                  menuItems[i].click()
                  manualDeletedCount++
                  break
                }
              }
            }
          }
        } catch (e) {
          console.error("操作单个视频失败:", e)
        }
      }

      // 2. 如果有勾选的视频，执行批量删除
      if (selectedCount > 0) {
        btn.textContent = `已选中 ${selectedCount} 个，正在删除...`
        await new Promise((r) => setTimeout(r, 500)) // 等待底部栏

        // 查找全局删除按钮
        const potentialDeleteBtns = Array.from(
          document.querySelectorAll('button, div[role="button"]')
        )
        // 过滤出含有“删除”且可见的按钮
        const globalDelBtn = potentialDeleteBtns.reverse().find((b) => {
          const text = b.textContent.trim()
          return (
            (text === "删除" || text.includes("删除(")) &&
            b.offsetParent !== null
          )
        })

        if (globalDelBtn) {
          console.log("找到全局删除按钮，点击执行")
          globalDelBtn.click()

          // 最终确认
          await new Promise((r) => setTimeout(r, 300))
          const finalConfirm = document.querySelector(
            ".bili-modal__footer .primary, .modal-footer .btn-primary, .bili-dialog__btn.confirm"
          )
          if (finalConfirm) finalConfirm.click()

          btn.textContent = `清理完成`
        } else {
          console.log("未找到全局删除按钮")
          btn.textContent = `已选中 ${selectedCount} 个，请手动点击删除`
          return // 不自动关闭提示框
        }
      } else if (manualDeletedCount > 0) {
        btn.textContent = `已清理 ${manualDeletedCount} 个`
      } else {
        btn.textContent = "未找到可清理项"
      }

      setTimeout(() => {
        prompt.remove()
        deletePromptElement = null
      }, 2000)
    })

  document.getElementById("cancel-delete").addEventListener("click", () => {
    prompt.remove()
    deletePromptElement = null
    // 取消高亮
    document
      .querySelectorAll('[data-bili-tool-checked="true"]')
      .forEach((item) => {
        item.style.opacity = ""
        item.style.border = ""
        delete item.dataset.biliToolChecked
      })
  })
}

// 获取关注列表（带错误处理）
function getFollowings() {
  return new Promise((resolve) => {
    try {
      chrome.runtime.sendMessage({ type: "getFollowings" }, (res) => {
        if (chrome.runtime.lastError) {
          console.error("获取关注列表失败:", chrome.runtime.lastError)
          resolve(null)
          return
        }
        resolve(res?.followings)
      })
    } catch (err) {
      console.error("扩展上下文失效:", err)
      resolve(null)
    }
  })
}
