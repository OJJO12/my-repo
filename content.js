// 监听“稍后再看”列表加载
const observer = new MutationObserver(async (mutations) => {
  for (const mutation of mutations) {
    if (mutation.addedNodes.length > 0) {
      const videoItems = document.querySelectorAll(".bili-video-card")
      if (videoItems.length > 0) {
        await handleVideos(videoItems)
      }
    }
  }
})

observer.observe(document.body, { childList: true, subtree: true })

// 处理视频列表
async function handleVideos(videoItems) {
  const { autoDelete } = await chrome.storage.sync.get("autoDelete")
  if (!autoDelete) return

  const followings = await getFollowings()
  if (!followings) return

  videoItems.forEach((item) => {
    const upLink = item.querySelector(".bili-video-card__info__author")
    if (!upLink) return
    const upMid = upLink.href.match(/\/space\/(\d+)/)?.[1]
    if (followings.includes(upMid)) {
      const delBtn = item.querySelector(".bili-video-card__action-btn.del")
      delBtn?.click()
      console.log(`已删除UP主 ${upMid} 的视频`)
    }
  })
}

// 从 Background 获取关注列表
function getFollowings() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ type: "getFollowings" }, (res) => {
      resolve(res?.followings)
    })
  })
}
