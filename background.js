// 获取当前用户ID
async function getSelfMid() {
  const res = await fetch("https://api.bilibili.com/x/web-interface/nav", {
    headers: { Referer: "https://www.bilibili.com/" },
    credentials: "include",
  })
  const data = await res.json()
  return data.code === 0 ? data.data.mid.toString() : null
}

// 获取关注列表
async function getFollowingsList() {
  const mid = await getSelfMid()
  if (!mid) return []

  let followings = []
  let pn = 1
  while (true) {
    const res = await fetch(
      `https://api.bilibili.com/x/relation/followings?vmid=${mid}&pn=${pn}&ps=50`,
      {
        headers: { Referer: "https://www.bilibili.com/" },
        credentials: "include",
      }
    )
    const data = await res.json()
    if (data.code !== 0 || !data.data?.list?.length) break
    followings = followings.concat(data.data.list.map((u) => u.mid.toString()))
    pn++
  }
  return followings
}

// 每日随机观看
async function randomWatch() {
  const { dailyWatch } = await chrome.storage.sync.get("dailyWatch")
  if (!dailyWatch) return

  const followings = await getFollowingsList()
  if (!followings.length) return

  const randomMid = followings[Math.floor(Math.random() * followings.length)]
  const res = await fetch(
    `https://api.bilibili.com/x/space/arc/search?mid=${randomMid}&ps=1&order=pubdate`,
    {
      headers: { Referer: "https://www.bilibili.com/" },
      credentials: "include",
    }
  )
  const data = await res.json()
  const video = data.data?.list?.vlist?.[0]
  if (video)
    chrome.tabs.create({ url: `https://www.bilibili.com/video/${video.bvid}` })
}

// 消息监听
chrome.runtime.onMessage.addListener((req, sender, sendRes) => {
  if (req.type === "getFollowings") {
    getFollowingsList().then((followings) => sendRes({ followings }))
    return true // 异步响应
  }
})

// 定时任务
chrome.alarms.create("dailyWatch", { periodInMinutes: 1440 })
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "dailyWatch") randomWatch()
})

// 初始化设置
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({ autoDelete: true, dailyWatch: true })
})
