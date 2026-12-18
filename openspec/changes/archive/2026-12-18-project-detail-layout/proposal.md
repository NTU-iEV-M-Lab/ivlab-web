# Change: 研究計畫頁改為可放詳細說明的兩欄版面

## Why
使用者希望計畫能說明得更詳細，而且已完成的計畫也要有說明，不能只列標題。版面要和研究方向頁一致。

## What Changes
- 執行中計畫以卡片呈現（寬螢幕三欄）：狀態、類別、計畫名稱、計畫目標、研究內容，底部為合作單位與所屬研究方向連結。
- 已完成計畫收成可展開的清單：平常只顯示名稱、類別與合作單位，點開後顯示計畫目標、研究內容、成果與外部報導連結。
- 移除側邊目錄與篩選按鈕；不顯示 YouTube 影片連結與計畫團隊。
- 計畫內容檔新增 `direction`、`work`、`outcomes` 欄位，內文改為計畫目標。
- 中英文同步。

## Impact
- Affected specs: `projects-page`
- Affected code: `content/projects/*.md`、`layouts/projects/list.html`、`static/css/layout.css`、`i18n/*.yaml`
