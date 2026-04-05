// Background service worker
// Syncs local storage to sync storage periodically

chrome.runtime.onInstalled.addListener(() => {
  console.log('THOUGHTZ installed');
});

// Sync local to sync storage every 5 minutes
const syncToCloud = async () => {
  try {
    const local = await chrome.storage.local.get(['thoughts']);
    if (local.thoughts) {
      await chrome.storage.sync.set({ thoughts: local.thoughts });
    }
  } catch (e) {
    // Sync storage has size limits — fail silently
    console.log('Sync skipped:', e.message);
  }
};

chrome.alarms.create('syncThoughts', { periodInMinutes: 5 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'syncThoughts') syncToCloud();
});
