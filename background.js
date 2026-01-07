// MD5 实现 (修复了变量遮蔽导致的 TypeError)
console.log("B站稍后再看助手 Background Service Worker 启动")

const md5 = (function () {
  function safe_add(x, y) {
    var lsw = (x & 0xffff) + (y & 0xffff)
    var msw = (x >> 16) + (y >> 16) + (lsw >> 16)
    return (msw << 16) | (lsw & 0xffff)
  }
  function bit_rol(num, cnt) {
    return (num << cnt) | (num >>> (32 - cnt))
  }
  function md5_cmn(q, a, b, x, s, t) {
    return safe_add(bit_rol(safe_add(safe_add(a, q), safe_add(x, t)), s), b)
  }
  function md5_ff(a, b, c, d, x, s, t) {
    return md5_cmn((b & c) | (~b & d), a, b, x, s, t)
  }
  function md5_gg(a, b, c, d, x, s, t) {
    return md5_cmn((b & d) | (c & ~d), a, b, x, s, t)
  }
  function md5_hh(a, b, c, d, x, s, t) {
    return md5_cmn(b ^ c ^ d, a, b, x, s, t)
  }
  function md5_ii(a, b, c, d, x, s, t) {
    return md5_cmn(c ^ (b | ~d), a, b, x, s, t)
  }

  function binl_md5(x, len) {
    x[len >> 5] |= 0x80 << len % 32
    x[(((len + 64) >>> 9) << 4) + 14] = len
    var a = 1732584193
    var b = -271733879
    var c = -1732584194
    var d = 271733878
    for (var i = 0; i < x.length; i += 16) {
      var olda = a
      var oldb = b
      var oldc = c
      var oldd = d
      a = md5_ff(a, b, c, d, x[i + 0], 7, -680876936)
      d = md5_ff(d, a, b, c, x[i + 1], 12, -389564586)
      c = md5_ff(c, d, a, b, x[i + 2], 17, 606105819)
      b = md5_ff(b, c, d, a, x[i + 3], 22, -1044525330)
      a = md5_ff(a, b, c, d, x[i + 4], 7, -176418897)
      d = md5_ff(d, a, b, c, x[i + 5], 12, 1200080426)
      c = md5_ff(c, d, a, b, x[i + 6], 17, -1473231341)
      b = md5_ff(b, c, d, a, x[i + 7], 22, -45705983)
      a = md5_ff(a, b, c, d, x[i + 8], 7, 1770035416)
      d = md5_ff(d, a, b, c, x[i + 9], 12, -1958414417)
      c = md5_ff(c, d, a, b, x[i + 10], 17, -42063)
      b = md5_ff(b, c, d, a, x[i + 11], 22, -1990404162)
      a = md5_ff(a, b, c, d, x[i + 12], 7, 1804603682)
      d = md5_ff(d, a, b, c, x[i + 13], 12, -40341101)
      c = md5_ff(c, d, a, b, x[i + 14], 17, -1502002290)
      b = md5_ff(b, c, d, a, x[i + 15], 22, 1236535329)
      a = md5_gg(a, b, c, d, x[i + 1], 5, -165796510)
      d = md5_gg(d, a, b, c, x[i + 6], 9, -1069501632)
      c = md5_gg(c, d, a, b, x[i + 11], 14, 643717713)
      b = md5_gg(b, c, d, a, x[i + 0], 20, -373897302)
      a = md5_gg(a, b, c, d, x[i + 5], 5, -701558691)
      d = md5_gg(d, a, b, c, x[i + 10], 9, 38016083)
      c = md5_gg(c, d, a, b, x[i + 15], 14, -660478335)
      b = md5_gg(b, c, d, a, x[i + 4], 20, -405537848)
      a = md5_gg(a, b, c, d, x[i + 9], 5, 568446438)
      d = md5_gg(d, a, b, c, x[i + 14], 9, -1019803690)
      c = md5_gg(c, d, a, b, x[i + 3], 14, -187363961)
      b = md5_gg(b, c, d, a, x[i + 8], 20, 1163531501)
      a = md5_gg(a, b, c, d, x[i + 13], 5, -1444681467)
      d = md5_gg(d, a, b, c, x[i + 2], 9, -51403784)
      c = md5_gg(c, d, a, b, x[i + 7], 14, 1735328473)
      b = md5_gg(b, c, d, a, x[i + 12], 20, -1926607734)
      a = md5_hh(a, b, c, d, x[i + 5], 4, -378558)
      d = md5_hh(d, a, b, c, x[i + 8], 11, -2022574463)
      c = md5_hh(c, d, a, b, x[i + 11], 16, 1839030562)
      b = md5_hh(b, c, d, a, x[i + 14], 23, -35309556)
      a = md5_hh(a, b, c, d, x[i + 1], 4, -1530992060)
      d = md5_hh(d, a, b, c, x[i + 4], 11, 1272893353)
      c = md5_hh(c, d, a, b, x[i + 7], 16, -155497632)
      b = md5_hh(b, c, d, a, x[i + 10], 23, -1094730640)
      a = md5_hh(a, b, c, d, x[i + 13], 4, 681279174)
      d = md5_hh(d, a, b, c, x[i + 0], 11, -358537222)
      c = md5_hh(c, d, a, b, x[i + 3], 16, -722521979)
      b = md5_hh(b, c, d, a, x[i + 6], 23, 76029189)
      a = md5_hh(a, b, c, d, x[i + 9], 4, -640364487)
      d = md5_hh(d, a, b, c, x[i + 12], 11, -421815835)
      c = md5_hh(c, d, a, b, x[i + 15], 16, 530742520)
      b = md5_hh(b, c, d, a, x[i + 2], 23, -995338651)
      a = md5_ii(a, b, c, d, x[i + 0], 6, -198630844)
      d = md5_ii(d, a, b, c, x[i + 7], 10, 1126891415)
      c = md5_ii(c, d, a, b, x[i + 14], 15, -1416354905)
      b = md5_ii(b, c, d, a, x[i + 5], 21, -57434055)
      a = md5_ii(a, b, c, d, x[i + 12], 6, 1700485571)
      d = md5_ii(d, a, b, c, x[i + 3], 10, -1894986606)
      c = md5_ii(c, d, a, b, x[i + 10], 15, -1051523)
      b = md5_ii(b, c, d, a, x[i + 1], 21, -2054922799)
      a = md5_ii(a, b, c, d, x[i + 8], 6, 1873313359)
      d = md5_ii(d, a, b, c, x[i + 15], 10, -30611744)
      c = md5_ii(c, d, a, b, x[i + 6], 15, -1560198380)
      b = md5_ii(b, c, d, a, x[i + 13], 21, 1309151649)
      a = md5_ii(a, b, c, d, x[i + 4], 6, -145523070)
      d = md5_ii(d, a, b, c, x[i + 11], 10, -1120210379)
      c = md5_ii(c, d, a, b, x[i + 2], 15, 718787259)
      b = md5_ii(b, c, d, a, x[i + 9], 21, -343485551)
    }
    return Array(a, b, c, d)
  }
  function rstr2binl(input) {
    var output = Array(input.length >> 2)
    for (var i = 0; i < output.length; i++) output[i] = 0
    for (var i = 0; i < input.length * 8; i += 8)
      output[i >> 5] |= (input.charCodeAt(i / 8) & 0xff) << i % 32
    return output
  }
  function binl2rstr(input) {
    var output = ""
    for (var i = 0; i < input.length * 32; i += 8)
      output += String.fromCharCode((input[i >> 5] >>> i % 32) & 0xff)
    return output
  }
  function rstr2hex(input) {
    var hex_tab = "0123456789abcdef"
    var output = ""
    var x
    for (var i = 0; i < input.length; i++) {
      x = input.charCodeAt(i)
      output += hex_tab.charAt((x >>> 4) & 0x0f) + hex_tab.charAt(x & 0x0f)
    }
    return output
  }
  return function (s) {
    return rstr2hex(binl2rstr(binl_md5(rstr2binl(s), s.length * 8)))
  }
})()

// WBI 签名工具
const WBI = {
  mixinKeyEncTab: [
    46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49,
    33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40,
    61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11,
    36, 20, 34, 44, 52,
  ],

  getMixinKey(orig) {
    return this.mixinKeyEncTab
      .map((n) => orig[n])
      .join("")
      .slice(0, 32)
  },

  encWbi(params, img_key, sub_key) {
    const mixin_key = this.getMixinKey(img_key + sub_key)
    const curr_time = Math.round(Date.now() / 1000)

    const newParams = { ...params, wts: curr_time }
    const sortedKeys = Object.keys(newParams).sort()

    const query = sortedKeys
      .map((key) => {
        // 过滤特殊字符
        const value = String(newParams[key]).replace(/[!'()*]/g, "")
        return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
      })
      .join("&")

    const w_rid = md5(query + mixin_key)
    return { ...newParams, w_rid }
  },
}

// 缓存关注列表
let followingsCache = {
  data: [],
  timestamp: 0,
  expire: 10 * 60 * 1000, // 10分钟缓存
}

// 缓存用户 WBI keys
let wbiKeysCache = {
  img_key: null,
  sub_key: null,
  timestamp: 0,
}

// 获取用户信息和 WBI Keys
async function getUserInfo() {
  try {
    const res = await fetch("https://api.bilibili.com/x/web-interface/nav", {
      headers: {
        Referer: "https://www.bilibili.com/",
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
      credentials: "include",
    })

    const contentType = res.headers.get("content-type")
    if (!contentType || !contentType.includes("application/json")) {
      console.error("获取用户信息失败，返回非JSON响应")
      return null
    }

    const data = await res.json()
    if (data.code === 0 && data.data) {
      // 提取 WBI Keys
      if (data.data.wbi_img) {
        const img_url = data.data.wbi_img.img_url
        const sub_url = data.data.wbi_img.sub_url
        wbiKeysCache = {
          img_key: img_url.substring(
            img_url.lastIndexOf("/") + 1,
            img_url.lastIndexOf(".")
          ),
          sub_key: sub_url.substring(
            sub_url.lastIndexOf("/") + 1,
            sub_url.lastIndexOf(".")
          ),
          timestamp: Date.now(),
        }
      }
      return data.data.mid.toString()
    }
    return null
  } catch (err) {
    console.error("获取用户信息出错:", err)
    return null
  }
}

// 获取关注列表
async function getFollowingsList() {
  // 检查缓存
  const now = Date.now()
  if (
    followingsCache.data.length > 0 &&
    now - followingsCache.timestamp < followingsCache.expire
  ) {
    console.log("使用缓存的关注列表")
    return followingsCache.data
  }

  const mid = await getUserInfo()
  if (!mid) {
    console.log("无法获取用户ID，可能未登录")
    return []
  }

  let followings = []
  let pn = 1
  const ps = 50

  while (true) {
    try {
      let url = `https://api.bilibili.com/x/relation/followings?vmid=${mid}&pn=${pn}&ps=${ps}`

      // 添加随机延迟防止风控
      await new Promise((r) => setTimeout(r, Math.random() * 200 + 100))

      const res = await fetch(url, {
        headers: {
          Referer: `https://space.bilibili.com/${mid}/fans/follow`,
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
        credentials: "include",
      })

      const data = await res.json()

      if (data.code !== 0) {
        console.warn(
          `获取关注列表第 ${pn} 页失败: code=${data.code}, msg=${data.message}`
        )
        break
      }

      if (!data.data?.list?.length) break

      followings = followings.concat(
        data.data.list.map((u) => u.mid.toString())
      )

      console.log(`已获取第 ${pn} 页关注列表，当前总数: ${followings.length}`)

      if (data.data.list.length < ps) break

      pn++
    } catch (err) {
      console.error("获取关注列表出错:", err)
      break
    }
  }

  // 更新缓存
  if (followings.length > 0) {
    followingsCache = {
      data: followings,
      timestamp: Date.now(),
      expire: 10 * 60 * 1000,
    }
    console.log("更新关注列表缓存，共", followings.length, "人")
  }

  return followings
}

// 每日随机观看 (支持手动触发)
async function randomWatch(isManual = false) {
  if (!isManual) {
    const { dailyWatch } = await chrome.storage.sync.get("dailyWatch")
    if (!dailyWatch) return { success: false, message: "功能未开启" }
  }

  const followings = await getFollowingsList()
  if (!followings.length) {
    return isManual
      ? { success: false, message: "未获取到关注列表" }
      : undefined
  }

  // 随机抽取一个MID
  const randomMid = followings[Math.floor(Math.random() * followings.length)]

  // 直接打开该UP主的主页
  try {
    const url = `https://space.bilibili.com/${randomMid}`
    chrome.tabs.create({ url: url })
    return { success: true }
  } catch (err) {
    console.error("打开主页失败:", err)
    return { success: false, message: err.message }
  }
}

// 随机抽取一个视频
async function randomVideo() {
  const followings = await getFollowingsList()
  if (!followings.length) {
    return { success: false, message: "未获取到关注列表" }
  }

  // 1. 随机抽取一个UP主
  const randomMid = followings[Math.floor(Math.random() * followings.length)]

  // 2. 打开该UP主的投稿视频页，并带上标记参数
  // 插件的 content.js 会检测这个参数，然后自动随机点击一个视频
  try {
    const url = `https://space.bilibili.com/${randomMid}/video?bili_loose_random=true`
    chrome.tabs.create({ url: url })
    return { success: true }
  } catch (err) {
    console.error("打开空间页失败:", err)
    return { success: false, message: err.message }
  }
}

// 消息监听
chrome.runtime.onMessage.addListener((req, sender, sendRes) => {
  if (req.type === "getFollowings") {
    getFollowingsList().then((followings) => sendRes({ followings }))
    return true // 异步响应
  }
  if (req.type === "triggerRandomWatch") {
    randomWatch(true).then((res) => sendRes(res))
    return true
  }
  if (req.type === "triggerRandomVideo") {
    randomVideo().then((res) => sendRes(res))
    return true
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
