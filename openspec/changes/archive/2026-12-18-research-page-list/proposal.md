# Change: 研究方向頁改為研究範疇加代表性研究清單

## Why
使用者認為卡片不夠專業，希望每個研究方向先寫出較大的研究問題與範圍（例如感知、定位、導航、GNSS／INS），再以清單列出代表性研究（標題、一行說明、發表處）。

## What Changes
- 每個方向兩欄：左欄為編號、標題、研究範疇與研究主題標籤；右欄為代表性論文與相關計畫。
- 代表性論文直接使用論文原始英文題目，附年份與發表處；審查中論文標示狀態。
- 方向一改為「先進自動駕駛技術」，範疇擴大到感知、定位與導航、決策規劃與安全研究。
- 移除 SAVLink 研究願景項目；圖片與影片不顯示。
- 中英文同步。

## Impact
- Affected specs: `research-page`
- Affected code: `content/research/_index.*.md`、`layouts/research/list.html`、`static/css/layout.css`、`i18n/*.yaml`
