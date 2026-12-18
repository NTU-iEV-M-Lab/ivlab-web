## Context

發表文章頁使用 `layouts/_default/list.html`，有多個 h2 時產生左側目錄（`.page-shell.has-toc`，桌機為 210px 側欄 + 內容欄）。內容欄目前有 `.page-publication .page-content { max-width: 82ch }`，在 1280px 的內容區中只用到約 760px；每個 `li` 有 20px/22px 上下留白，字級 1.0625rem、行高 1.85。頁首 `.page-heading` 使用 1fr/3fr 的格線，與下方 210px 目錄欄不對齊。

另有「改善手機版版面」的 PR 新增 `static/css/mobile.css`，只在 700px 以下覆寫發表文章頁規則。

## Goals / Non-Goals

**Goals:** 桌機寬度減少右側與上下空白；頁首標題對齊內容欄。

**Non-Goals:** 不改內容、不加新的版面元件或腳本、不碰 700px 以下的規則。

## Decisions

- 只改 `static/css/custom.css` 裡 `.page-publication` 的既有規則，不改 layout 模板：避免與其他進行中的 PR 衝突，也不改變內容結構。
- 取消 `max-width: 82ch`。內容欄在最寬時約 1020px，引用文字以 0.98rem、行高 1.7 排版，每行約 110 個字元，對參考文獻清單仍可閱讀。
- 條目上下留白由 20/22px 改為 12/13px。
- `.page-publication .page-heading > .site-container` 改用與目錄相同的欄寬（210px/48px，1200px 以下 190px/32px），900px 以下目錄改為橫排時維持原樣。

## Risks / Trade-offs

- 行長變長 → 以較小字級與行高平衡；仍保留每篇之間的分隔線，維持可辨識性。
