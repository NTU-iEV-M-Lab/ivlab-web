# 首頁 YouTube 影片自動循環播放

## Why
維護者希望網站上的影片都自動循環播放。研究計畫頁與首頁的本機影片已經如此，但首頁內嵌的 YouTube 影片仍需手動點擊才會播放。

## What Changes
- 內容中的 YouTube 內嵌影片一律加上靜音、自動播放與循環參數（`autoplay=1&mute=1&loop=1&playlist=<ID>`），並在 iframe 的 `allow` 加入 `autoplay`。
- 訪客的系統設定為減少動態時，不自動播放。

## Impact
- Affected specs: `page-content`
- Affected code: `layouts/partials/render-content.html`、`static/js/site.js`
