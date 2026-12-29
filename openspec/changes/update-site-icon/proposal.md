# Proposal

## Why

導覽列已經使用新版實驗室 logo，但瀏覽器分頁的小圖示仍是舊版設計，而且是長條形圖片，縮到分頁大小時幾乎看不出內容。維護者要求網站的小 logo 全面更新成新版。

## What Changes

- 瀏覽器分頁圖示改用依新版 logo 簡化的整車與「i」剪影（填滿正方形寬度，專為小尺寸重畫），並依訪客瀏覽器的深淺色主題自動切換：淺色主題用深色版，深色主題用白色版，主題改變時即時更新。
- 無法切換時（例如停用 JavaScript），使用深綠底、白色圖形的備用圖示，兩種主題都看得到。
- 新增手機「加入主畫面」用的圖示（目前沒有）。
- 刪除已無人使用的舊版 `static/images/logo-lab.png`，以及 `hugo.toml` 中指向不存在檔案的 `favicon` 設定。

受影響頁面：全部中英文頁面的 `<head>`。沒有修改中英文內容檔。

不在本次範圍：導覽列 logo（已是新版）、臺大校徽、頁面內文與照片、中心網站（UVRDC_web，未使用實驗室 logo）。

## Capabilities

### New Capabilities

無。

### Modified Capabilities

- `assets-and-styling`：新增網站圖示的規定。

## Impact

- `static/images/favicon/`（新增）、`static/images/logo-lab.png`（刪除）
- `layouts/partials/site-favicon.html`、`hugo.toml`、`README.md`
