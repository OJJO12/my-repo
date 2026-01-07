// MD5 实现
console.log("B站稍后再看助手 Background Service Worker 启动")

const md5 = (function () {
  function n(n, t) {
    var r = (65535 & n) + (65535 & t)
    return (((n >> 16) + (t >> 16) + (r >> 16)) << 16) | (65535 & r)
  }
  function t(t, r, e, u, o, f) {
    return n(((a = n(n(r, t), n(u, f))) << (c = o)) | (a >>> (32 - c)), e)
    var a, c
  }
  function r(n, t, r, e, u, o, f) {
    return t((t & r) | (~t & e), n, t, u, o, f)
  }
  function e(n, t, r, e, u, o, f) {
    return t((t & e) | (r & ~e), n, t, u, o, f)
  }
  function u(n, t, r, e, u, o, f) {
    return t(t ^ r ^ e, n, t, u, o, f)
  }
  function o(n, t, r, e, u, o, f) {
    return t(r ^ (t | ~e), n, t, u, o, f)
  }
  function f(f, a) {
    ;(f = (function (n) {
      for (
        var t = ((n.length + 8) >> 6) + 1, r = Array(16 * t), e = 0;
        e < 16 * t;
        e++
      )
        r[e] = 0
      for (e = 0; e < n.length; e++)
        r[e >> 2] |= n.charCodeAt(e) << ((e % 4) * 8)
      return (
        (r[e >> 2] |= 128 << ((e % 4) * 8)), (r[16 * t - 2] = 8 * n.length), r
      )
    })(f)),
      (a = a ? a : "")
    for (
      var c = 1732584193, i = -271733879, l = -1732584194, v = 271733878, d = 0;
      d < f.length;
      d += 16
    ) {
      var h = c,
        g = i,
        s = l,
        A = v
      ;(c = r(c, i, l, v, f[d + 0], 7, -680876936)),
        (v = r(v, c, i, l, f[d + 1], 12, -389564586)),
        (l = r(l, v, c, i, f[d + 2], 17, 606105819)),
        (i = r(i, l, v, c, f[d + 3], 22, -1044525330)),
        (c = r(c, i, l, v, f[d + 4], 7, -176418897)),
        (v = r(v, c, i, l, f[d + 5], 12, 1200080426)),
        (l = r(l, v, c, i, f[d + 6], 17, -1473231341)),
        (i = r(i, l, v, c, f[d + 7], 22, -45705983)),
        (c = r(c, i, l, v, f[d + 8], 7, 1770035416)),
        (v = r(v, c, i, l, f[d + 9], 12, -1958414417)),
        (l = r(l, v, c, i, f[d + 10], 17, -42063)),
        (i = r(i, l, v, c, f[d + 11], 22, -1990404162)),
        (c = r(c, i, l, v, f[d + 12], 7, 1804603682)),
        (v = r(v, c, i, l, f[d + 13], 12, -40341101)),
        (l = r(l, v, c, i, f[d + 14], 17, -1502002290)),
        (i = r(i, l, v, c, f[d + 15], 22, 1236535329)),
        (c = e(c, i, l, v, f[d + 1], 5, -165796510)),
        (v = e(v, c, i, l, f[d + 6], 9, -1069501632)),
        (l = e(l, v, c, i, f[d + 11], 14, 643717713)),
        (i = e(i, l, v, c, f[d + 0], 20, -373897302)),
        (c = e(c, i, l, v, f[d + 5], 5, -701558691)),
        (v = e(v, c, i, l, f[d + 10], 9, 38016083)),
        (l = e(l, v, c, i, f[d + 15], 14, -660478335)),
        (i = e(i, l, v, c, f[d + 4], 20, -405537848)),
        (c = e(c, i, l, v, f[d + 9], 5, 568446438)),
        (v = e(v, c, i, l, f[d + 14], 9, -1019803690)),
        (l = e(l, v, c, i, f[d + 3], 14, -187363961)),
        (i = e(i, l, v, c, f[d + 8], 20, 1163531501)),
        (c = e(c, i, l, v, f[d + 13], 5, -1444681467)),
        (v = e(v, c, i, l, f[d + 2], 9, -51403784)),
        (l = e(l, v, c, i, f[d + 7], 14, 1735328473)),
        (i = e(i, l, v, c, f[d + 12], 20, -1926607734)),
        (c = u(c, i, l, v, f[d + 5], 4, -378558)),
        (v = u(v, c, i, l, f[d + 8], 11, -2022574463)),
        (l = u(l, v, c, i, f[d + 11], 16, 1839030562)),
        (i = u(i, l, v, c, f[d + 14], 23, -35309556)),
        (c = u(c, i, l, v, f[d + 1], 4, -1530992060)),
        (v = u(v, c, i, l, f[d + 4], 11, 1272893353)),
        (l = u(l, v, c, i, f[d + 7], 16, -155497632)),
        (i = u(i, l, v, c, f[d + 10], 23, -1094730640)),
        (c = u(c, i, l, v, f[d + 13], 4, 681279174)),
        (v = u(v, c, i, l, f[d + 0], 11, -358537222)),
        (l = u(l, v, c, i, f[d + 3], 16, -722521979)),
        (i = u(i, l, v, c, f[d + 6], 23, 76029189)),
        (c = u(c, i, l, v, f[d + 9], 4, -640364487)),
        (v = u(v, c, i, l, f[d + 12], 11, -421815835)),
        (l = u(l, v, c, i, f[d + 15], 16, 530742520)),
        (i = u(i, l, v, c, f[d + 2], 23, -995338651)),
        (c = o(c, i, l, v, f[d + 0], 6, -198630844)),
        (v = o(v, c, i, l, f[d + 7], 10, 1126891415)),
        (l = o(l, v, c, i, f[d + 14], 15, -1416354905)),
        (i = o(i, l, v, c, f[d + 5], 21, -57434055)),
        (c = o(c, i, l, v, f[d + 12], 6, 1700485571)),
        (v = o(v, c, i, l, f[d + 3], 10, -1894986606)),
        (l = o(l, v, c, i, f[d + 10], 15, -1051523)),
        (i = o(i, l, v, c, f[d + 1], 21, -2054922799)),
        (c = o(c, i, l, v, f[d + 8], 6, 1873313359)),
        (v = o(v, c, i, l, f[d + 15], 10, -30611744)),
        (l = o(l, v, c, i, f[d + 6], 15, -1560198380)),
        (i = o(i, l, v, c, f[d + 13], 21, 1309151649)),
        (c = o(c, i, l, v, f[d + 4], 6, -145523070)),
        (v = o(v, c, i, l, f[d + 11], 10, -1120210379)),
        (l = o(l, v, c, i, f[d + 2], 15, 718787259)),
        (i = o(i, l, v, c, f[d + 9], 21, -343485551)),
        (c = n(c, h)),
        (i = n(i, g)),
        (l = n(l, s)),
        (v = n(v, A))
    }
    return Array.prototype.map
      .call(new Uint8Array(new Uint32Array([c, i, l, v]).buffer), function (n) {
        return (n < 16 ? "0" : "") + n.toString(16)
      })
      .join("")
  }
  return f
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

      // 如果有 WBI keys，尝试签名 (虽然 followings 接口可能不需要，但带上更稳妥)
      // 注意：relation/followings 接口目前实际上不需要 WBI，但是为了防止未来变化和风控，
      // 我们先使用标准请求。如果标准请求失败，可以考虑 WBI。
      // 目前已知 x/relation/followings 不需要 WBI，但需要 Referer。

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
        // 如果是 -403 或 -101，可能是未登录或风控
        break
      }

      if (!data.data?.list?.length) break

      followings = followings.concat(
        data.data.list.map((u) => u.mid.toString())
      )

      console.log(`已获取第 ${pn} 页关注列表，当前总数: ${followings.length}`)

      // 如果获取数量少于 ps，说明是最后一页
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

// 每日随机观看
async function randomWatch() {
  const { dailyWatch } = await chrome.storage.sync.get("dailyWatch")
  if (!dailyWatch) return

  const followings = await getFollowingsList()
  if (!followings.length) return

  const randomMid = followings[Math.floor(Math.random() * followings.length)]

  // 搜索接口通常需要 WBI
  let queryParams = {
    mid: randomMid,
    ps: 1,
    order: "pubdate",
  }

  if (wbiKeysCache.img_key && wbiKeysCache.sub_key) {
    queryParams = WBI.encWbi(
      queryParams,
      wbiKeysCache.img_key,
      wbiKeysCache.sub_key
    )
  }

  const queryString = Object.keys(queryParams)
    .map((k) => `${k}=${queryParams[k]}`)
    .join("&")

  try {
    const res = await fetch(
      `https://api.bilibili.com/x/space/wbi/arc/search?${queryString}`, // 注意这里用了 wbi 路径
      {
        headers: {
          Referer: "https://www.bilibili.com/",
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
        credentials: "include",
      }
    )
    const data = await res.json()
    const video = data.data?.list?.vlist?.[0]
    if (video)
      chrome.tabs.create({
        url: `https://www.bilibili.com/video/${video.bvid}`,
      })
  } catch (err) {
    console.error("随机观看失败:", err)
  }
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
