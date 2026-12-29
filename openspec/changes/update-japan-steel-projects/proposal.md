# Proposal

## Why

ChaboGPT 論文已被 ASCE 的 Journal of Structural Engineering 接受，但網站仍標示「審查中」，著作頁也還沒有這篇論文。與名古屋大學合作的第二期計畫也尚未列在網站上，維護者已確認可以公開概要。

## What Changes

- 著作頁：期刊論文第一筆新增 ChaboGPT 論文，作者與年份格式與清單其他期刊論文一致，標示 in press；DOI 尚未上線，先不放連結。
- 著作頁：國際會議、國內會議與技術報告的引用格式統一為與期刊論文相同（作者、年份、題目、發表處），不增刪論文；並修正兩處錯字（慣性導航系統、Varaiya）。
- 全站英文論文題目統一為句首大寫（專有名詞與縮寫除外），計畫頁的相關論文改用與著作頁相同的引用，引用中不放 DOI；中文著作頁的類別標題統一為英文在前、中文在後。
- ChaboGPT 計畫頁：移除成果中「審查中」的論文項目，改在「相關論文」區塊列出完整引用，格式與其他計畫頁的論文一致。
- 研究方向頁：Physical AI 的代表性論文改為顯示期刊名稱並標示「已接受」。
- 新增第二期計畫頁（執行中、國際合作），只說明大致方向，不放方法細節、數據或圖片；後續論文只列作者與題目，不標期刊與狀態。
- ChaboGPT 計畫頁與第二期計畫頁互相連結，研究方向頁加入第二期計畫與一個主題關鍵字。
- 計畫獨立頁內文連結改用網站的連結顏色（`static/css/projects.css`），原本會顯示瀏覽器預設藍色。
- 所有計畫獨立頁重新設計為同一版面：狀態、名稱與基本資料集中在頁首，取消右側欄；標題使用整列寬度，放不下時只在詞組之間換行；主視覺與摘要並排，研究內容改為編號卡片。
- 光纖陀螺儀計畫的圖片重新排序，讓兩張圖並排、不留空格。
- 研究方向頁規格補上「已接受、尚未刊出」論文的標示方式。

## Capabilities

### New Capabilities

無。

### Modified Capabilities

- `research-page`: 代表性論文新增「已接受、尚未刊出」的標示規則。
- `page-content`: 新增著作清單引用格式規則。
- `projects-page`: 更新計畫獨立頁版面，新增標題排版與研究內容卡片規則。

## Impact

- 受影響頁面：著作頁、研究方向頁、研究計畫列表、ChaboGPT 計畫頁、第二期計畫頁（中英文）。
- 內容檔：`content/publication/_index.{zh,en}.md`、`content/research/_index.{zh,en}.md`、`content/projects/pinn-cyclic-hardening.{zh,en}.md`、`content/projects/fog-ins-multimodal-navigation.{zh,en}.md`、`content/projects/steel-member-seismic.{zh,en}.md`（新增）。
- 新版面套用到所有計畫獨立頁（中英文），其他計畫的文字內容不變，中文檔新增 `titleParts`。
- 版面與樣式：`layouts/projects/single.html`、`static/css/projects.css`、`static/css/mobile.css`。
- 不在本次範圍內：第二期計畫的技術內容與分工、後續論文的投稿狀態、其他頁面的版面。
