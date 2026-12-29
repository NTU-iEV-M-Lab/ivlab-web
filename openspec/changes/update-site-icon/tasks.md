# Tasks

## 1. 實作

- [x] 1.1 由新版 logo 製作 `static/images/favicon/` 圖示（深色版、白色版與備用 ico，各含 16、32、48 px；apple-touch-icon 180 px），在淺色與深色底上目視確認
- [x] 1.2 `layouts/partials/site-favicon.html` 改用新圖示，建置後每頁 `<head>` 都引用新檔
- [x] 1.3 刪除 `static/images/logo-lab.png` 與 `hugo.toml` 失效的 `favicon` 設定，全 repo 搜尋不到引用
- [x] 1.4 README 補上網站圖示的修改位置
- [x] 1.6 依維護者意見放大圖形：分頁圖示改為重畫的整車與「i」剪影，手機圖示縮小留白，在 16、32 px 目視確認
- [x] 1.5 依瀏覽器深淺色主題切換圖示，以瀏覽器模擬深色、淺色、即時切換與停用 JavaScript 確認

## 2. 驗證

- [x] 2.1 中英文內容同步：確認中英文頁面都使用新圖示（本次沒有內容檔變動）
- [x] 2.2 Hugo 建置與 check_seo.py 驗證（production 與 development）皆通過
- [x] 2.3 私人預覽給維護者確認
