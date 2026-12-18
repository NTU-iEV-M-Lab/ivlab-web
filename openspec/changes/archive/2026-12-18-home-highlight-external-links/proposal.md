# Change: 首頁亮點連結只放外部報導

## Why
首頁的亮點成果卡片是對外展示過去的成果，使用者希望卡片右側的連結都只連到外部網站的報導，不要連回網站內部頁面，也不要放 YouTube 影片連結。

## What Changes
- 臺中港亮點移除「貨櫃場站載具數位雙生計畫介紹」站內連結，只留臺大工學院報導。
- 三則亮點都移除「在 YouTube 觀看…」連結，影片已嵌在卡片中。
- 新增使用者審核過的 10 篇外部報導（杜拜 6 篇、NTU EAT 4 篇），每則連結附上媒體來源，清單上方標示「媒體報導」，維持簡潔排版。
- 研究方向頁五個方向的標題與說明改為較正式的學術寫法（例如「自動駕駛感知與定位技術」）。
- 中英文同步修改。

## Impact
- Affected specs: `home-layout`
- Affected code: `content/_index.*.md`、`content/research/_index.*.md`、`static/css/layout.css`
