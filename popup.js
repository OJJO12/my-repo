document.addEventListener("DOMContentLoaded", () => {
  const autoDelete = document.getElementById("autoDelete")
  const dailyWatch = document.getElementById("dailyWatch")
  const randomWatchBtn = document.getElementById("randomWatchBtn")
  const randomVideoBtn = document.getElementById("randomVideoBtn")
  const statusDiv = document.getElementById("status")

  chrome.storage.sync.get(["autoDelete", "dailyWatch"], (data) => {
    autoDelete.checked = data.autoDelete ?? false
    dailyWatch.checked = data.dailyWatch ?? false
  })

  autoDelete.addEventListener("change", () => {
    chrome.storage.sync.set({ autoDelete: autoDelete.checked })
  })

  dailyWatch.addEventListener("change", () => {
    chrome.storage.sync.set({ dailyWatch: dailyWatch.checked })
  })

  // 随机访问UP主
  randomWatchBtn.addEventListener("click", () => {
    statusDiv.textContent = "正在抽取UP主..."
    randomWatchBtn.disabled = true

    chrome.runtime.sendMessage({ type: "triggerRandomWatch" }, (response) => {
      randomWatchBtn.disabled = false
      if (chrome.runtime.lastError) {
        statusDiv.textContent = "出错: " + chrome.runtime.lastError.message
        return
      }

      if (response && response.success) {
        statusDiv.textContent = "已打开UP主主页"
        setTimeout(() => {
          statusDiv.textContent = ""
        }, 3000)
      } else {
        statusDiv.textContent = response?.message || "抽取失败，请稍后重试"
      }
    })
  })

  // 随机观看视频
  randomVideoBtn.addEventListener("click", () => {
    statusDiv.textContent = "正在抽取视频..."
    randomVideoBtn.disabled = true

    chrome.runtime.sendMessage({ type: "triggerRandomVideo" }, (response) => {
      randomVideoBtn.disabled = false
      if (chrome.runtime.lastError) {
        statusDiv.textContent = "出错: " + chrome.runtime.lastError.message
        return
      }

      if (response && response.success) {
        statusDiv.textContent = "已打开视频页面"
        setTimeout(() => {
          statusDiv.textContent = ""
        }, 3000)
      } else {
        statusDiv.textContent = response?.message || "抽取失败，请稍后重试"
      }
    })
  })
})
