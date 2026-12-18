# Change: 消息與活動改為單一時間軸

## Why
使用者否決了上一版設計：實驗室活動與中心（UVRDC）活動分成兩個區塊，卡片樣式不同；點卡片跳出的視窗只是重複卡片內容，還要再點一次；沒有近期活動時頂端留著空的「近期活動（0）」；活動單頁是加框的側欄版面，日期與地點重複出現，並有「活動已結束」標籤；新增活動的欄位與步驟不夠直覺。使用者希望樣式一致、版面更簡潔、操作更直接、過去活動頁更好讀，並且更容易維護。

第二輪回饋：「不要分中心或實驗室」、「每一個活動頁應該都要能點進去」、「每個活動的 layout 應該要統一風格」。中心活動不應再以外部連結離開本網站；兩則實驗室活動頁的版面也不一致（一則為文字加兩張照片，另一則為兩欄、右側直式海報與深色演講框）。

## What Changes
- 新增 content adapter `content/news/_content.gotmpl`（Hugo 0.126 起支援，CI 使用 0.128）：每次建置讀取中心 `events.json`，為每則中心活動在本網站產生中英文活動頁（`/news/<slug>/`、`/en/news/<slug>/`），欄位對應為與實驗室活動相同的 front matter（`summary`、`eventType`、`location`、`photos`、`cover`、`topics`、`links`），另有 `agenda`、`agendaLabel`、`organizers` 與中心原始紀錄網址；`sections` 轉為內文（h2 + 段落）。讀不到清單時使用 `data/uvrdc_events.json` 備份（唯一一份）；線上清單某一則缺少 `sections` 時改用備份中同一 slug 的那一則。實驗室頁面以 `uvrdc` 對應的活動不另外產生頁面。只有月份的日期以該月 1 日作為頁面日期，顯示時仍只顯示月份。
- 新增 `news/event.html`，把每個活動頁（實驗室撰寫或自動產生）整理成同一種活動資料（標題、摘要、日期文字、起訖日、地點、類型、縮圖、站內網址、是否近期）；`news/events.html` 改為直接從 news 區塊的所有頁面取得清單，回傳近期（由近到遠）與過去（由新到舊）。
- 中心活動清單改為包含完整內容（`sections`、`gallery`、`agenda`、`resources`、`topics`、`format`、`organizers`、`image` 等）；`data/uvrdc_events.json` 備份更新為新格式。圖片以絕對網址直接引用，不在建置時下載。
- `/news/` 改為單一時間軸：有近期活動時才顯示「近期活動」區塊，過去活動依年份分組，實驗室與中心活動依日期交錯排列。每則活動使用同一個列表元件（日期欄、文字、縮圖），整列可點，所有活動都進入本網站的活動頁；列表不再有外部連結或 ↗ 標示。
- 列表不區分活動來自實驗室或中心：不顯示來源文字，也不提供來源篩選（使用者回饋：活動基本上都由實驗室主辦）。
- **BREAKING** 移除活動卡片的詳細內容視窗（`event-dialog.js`、`<dialog>`、相關 CSS 與字串）。
- 所有活動頁使用同一個版型（`news/detail.html`），區塊順序與樣式固定，沒有資料的區塊省略：原文標題、資訊列（類型・日期・地點；近期活動加「即將舉行」、報名按鈕與截止日）、主辦、摘要、圖片、內文、受邀演講、議程、主題、連結、較早／較新的活動與回到列表。照片與海報共用同一個圖片元件：第一張為主圖、其餘排成格狀（共兩張時並排），皆附說明並可點開原圖；直式圖片放在淺色底板內並限制高度。**BREAKING** 移除「海報在右側」的兩欄版面。受邀演講改為與頁面同色系的淺色重點框。實驗室 Markdown 的 h2 與中心活動段落標題同一樣式。連結列最後為中性的「完整活動紀錄 ↗」（自動產生的活動與有 `uvrdc` 對應的實驗室活動）。移除「活動已結束」標籤與重複日期地點的資訊欄。
- 首頁只在有近期活動時顯示最多三則，使用同一個列表元件。
- 新增選填欄位 `cover`（列表縮圖，順序為 `cover` → `poster` → 第一張 `photos`）；`archetypes/news.md` 改為附中文註解的範本；README 新增「新增／管理活動」說明。
- 移除不再使用的版型、樣式、腳本與字串。

## Impact
- Affected specs: `news-events`（並取代 `add-tokyo-exchange-2026` 中的 Event card dialog 與 Event detail layout，以及 `sync-uvrdc-events` 中的 UVRDC center events 區塊呈現方式）
- Affected code: `content/news/_content.gotmpl`（新增）、`layouts/news/*.html`、`layouts/partials/news/*`（新增 `events.html`、`event.html`、`row.html`、`dates.html`、`figure.html`；移除 `card.html`、`feature.html`、`split.html`、`date-range.html`、`end-date.html`、`is-upcoming.html`）、`layouts/partials/uvrdc/*`（移除）、`layouts/partials/home-news.html`、`layouts/_default/baseof.html`、`static/js/news-filter.js`（新增）、`static/js/event-dialog.js`（移除）、`static/js/animations.js`、`static/css/custom.css`、`static/css/layout.css`、`i18n/*.yaml`、`data/uvrdc_events.json`、`archetypes/news.md`、`README.md`
- 依賴 UVRDC_web 的 `events.json` 輸出完整內容欄位；線上清單尚未提供時，以備份中同一 slug 的內容補上；備份也沒有的活動仍會產生活動頁，只顯示標題、日期、地點、摘要與完整活動紀錄連結。
- 消息與活動區的頁面數增加（每語言 12 則活動頁：實驗室 2 則＋中心 11 則－1 則以 `uvrdc` 去重），Sitemap 與 hreflang 由 Hugo 一併產生；`scripts/check_seo.py` 不需修改。
