# Change: 每個研究計畫新增獨立介紹頁

## Why
使用者覺得研究計畫頁內容太空，並提供了光纖陀螺儀計畫（NSTC 114-2221-E-002-157）的成果報告與海報、臺中港跨運車自動駕駛系統的期末報告，以及 ChaboGPT 的介紹影片，希望放上網站。這些內容放進列表會讓列表過長，因此每個計畫改為一個獨立頁面，列表保持精簡。

## What Changes
- 每個計畫產生獨立頁面 `/projects/<slug>/`，版面統一：計畫摘要、關鍵數據、圖片、計畫目標、研究內容、成果、介紹影片、相關論文、外部連結，側欄列出計畫編號、執行期間、主持人、合作單位、類別與研究方向。
- 計畫內容檔新增選填欄位：`number`、`period`、`investigators`、`gallery`（圖片與說明）、`highlights`（數字與說明）、`papers`。內文以 `<!--more-->` 分隔：前段為列表用的計畫目標摘要，後段為詳細說明。
- 依使用者回饋，列表頁改為比照消息與活動頁的時間軸式列表：依「執行中／已完成」分組，每列顯示期間或狀態、類別、副標、計畫名稱、摘要與縮圖，整列可點進計畫獨立頁；移除原本的卡片與可展開清單。
- 計畫獨立頁以主視覺開頭：有介紹影片時顯示影片封面與播放鈕（點擊後載入 YouTube 播放器），否則顯示主圖。圖片區可放本站短片。列表頁只標示「含影片」，不放 YouTube 連結。
- 依提供資料充實光纖陀螺儀計畫、臺中港跨運車計畫，ChaboGPT 計畫加入介紹影片。中英文同步。
- 樣式放在新檔 `static/css/projects.css`，只由計畫頁載入，避免與消息與活動頁改版（PR 6）衝突。

## Impact
- Affected specs: `projects-page`
- Affected code: `content/projects/*.md`、`layouts/projects/list.html`、`layouts/projects/single.html`（新增）、`static/css/projects.css`（新增）、`static/images/projects/`（新增）、`i18n/*.yaml`
