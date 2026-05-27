let startTime = Date.now();

chrome.tabs.onActivated.addListener(async (activeInfo) => {

  chrome.tabs.get(activeInfo.tabId, async (tab) => {

    const url = tab.url;

    const endTime = Date.now();

    const timeSpent = Math.floor((endTime - startTime) / 1000);

    startTime = endTime;

    const data = {
      website: url,
      timeSpent: timeSpent,
    };

    fetch("http://localhost:5000/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

  });

});