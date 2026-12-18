# Change: 新增 2026 東京學術交流活動紀錄，並讓活動可放合照

## Why
李綱教授於 2026 年 12 月隨臺大機械系參訪團赴東京大學與東京科學大學交流。使用者希望把這次交流放上網站，只放合照。現有活動只能放直式海報，沒有放照片的欄位。

## What Changes
- 活動新增選填欄位 `photos`（`src`、`alt`、`caption`）。活動頁以橫式照片呈現；沒有海報時，活動卡片以第一張照片作縮圖。
- 新增活動 `tokyo-academic-exchange-2026`（中英文），附兩校的合照，內容取自出國報告。

- 活動單頁改版：資訊列（類型、狀態、日期、地點）→ 並排等高的照片 → 內文與右側資訊欄，不再重複顯示標題。
- 消息與活動頁的卡片點擊時跳出詳細內容視窗。

## Impact
- Affected specs: `news-events`
- Affected code: `layouts/partials/news/feature.html`、`layouts/partials/news/card.html`、`layouts/partials/news/detail.html`、`layouts/news/*.html`、`layouts/partials/uvrdc/card.html`、`static/js/event-dialog.js`、`i18n/*.yaml`、`static/css/layout.css`、`content/news/tokyo-academic-exchange-2026/`、`static/events/tokyo-academic-exchange-2026/`
