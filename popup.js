// 既に保存されているAPIキーを表示
chrome.storage.sync.get(['apiKey', 'model', 'prompt'], (result) => {
    if (result.apiKey) {
        document.getElementById('apiKey').innerText = "入力済み";
    } else{
        document.getElementById('apiKey').innerText = "未入力";
    }
    if (result.model) {
        document.getElementById('model').innerText = result.model;
    }else {
        document.getElementById('model').innerText = "未設定"
    }
    if (result.prompt) {
        document.getElementById('prompt').value = result.prompt;
    } else {
        chrome.runtime.sendMessage({type: "getDefaultPrompt"}, (response) => {
            document.getElementById('prompt').value = response.defaultPrompt;
        });
    }
});

// オプションページを開く
document.getElementById('openOptionsLink').addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
});