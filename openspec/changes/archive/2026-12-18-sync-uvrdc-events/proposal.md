# Change: 同步無人載具研發設計中心（UVRDC）的活動

## Why
李綱教授是 UVRDC 中心主任。使用者希望實驗室網站的活動與中心網站連動，活動只在中心網站維護一次。

## What Changes
- 建置時抓取中心網站輸出的 `events.json`（設定於 `params.uvrdcEventsURL`）；抓不到時改用 `data/uvrdc_events.json` 備份。`getresource` 快取設為 0，每天排程重建都會取得最新活動。
- 消息與活動頁新增「無人載具研發設計中心活動」區塊：說明來源並連到中心網站，依「近期活動」與年份列出中心活動，卡片連到中心網站的活動頁。
- 首頁在實驗室或中心有近期活動時顯示最新消息區，中心近期活動最多 3 則。
- 實驗室已有自己頁面的活動以 `uvrdc` 欄位標示對應的中心活動，避免重複列出。

## Impact
- Affected specs: `news-events`
- Affected code: `hugo.toml`、`layouts/partials/uvrdc/*`、`layouts/news/list.html`、`layouts/partials/home-news.html`、`data/uvrdc_events.json`、`i18n/*.yaml`、`static/css/layout.css`
- 依賴 UVRDC_web 輸出 `events.json`（UVRDC_web PR #2）
