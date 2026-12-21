# Change: 成員頁照片輪播新增 2026 Garmin 參訪合照

## Why
實驗室師生於 2026 年 12 月 21 日參訪 Garmin，維護者希望把當天合照放進成員頁的照片輪播。

## What Changes
- 新增 `static/images/garmin_visit_2026.jpg`（1477×1108，與其他輪播照片同為 4:3，300 KB 以內）。
- 成員頁輪播的第一張改為這張合照，原有照片順序不變、往後移一張。
- 縮圖列改為依照片數量自動分欄，六張照片仍排成一列（原本固定五欄，第六張會掉到第二列）。

## Impact
- Affected specs: `page-content`
- 受影響頁面：成員頁（`/member/`、`/en/member/`）。
- Affected code: `static/css/custom.css`（縮圖列）。
- 中英文內容檔：`content/member/_index.zh.md`、`content/member/_index.en.md`。
- 不在本次範圍內：不新增活動頁、不改輪播版型與其他照片、不在照片標註人名。
