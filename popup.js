document.addEventListener("DOMContentLoaded", () => {
  const autoDelete = document.getElementById("autoDelete")
  const dailyWatch = document.getElementById("dailyWatch")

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
})
