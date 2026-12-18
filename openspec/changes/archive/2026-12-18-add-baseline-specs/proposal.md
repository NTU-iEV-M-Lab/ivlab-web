# Proposal

## Why

實驗室網站改用 OpenSpec（spec-driven）開發與管理。導入前網站的行為只散落在 README、LOCAL_PREVIEW.md、ANIMATION_NOTES.md 與程式碼裡，沒有一份可以對照的規格。之後每次修改都要先寫 change proposal 與 spec delta，因此需要先把「目前網站已經做到的事」整理成基準 specs，後續的變更才有東西可以比對。

## What Changes

- 初始化 OpenSpec（`openspec/config.yaml`、專案內的 OpenSpec skills），並把專案說明與網站更新流程寫進 `config.yaml` 的 `context`。
- 依照現有網站整理六項基準 capability 的 specs，只描述現況，不改動任何網站頁面、樣式或部署設定。
- `.gitignore` 不再忽略 `openspec/` 與 `.claude/skills/`，讓規格與 skills 納入版本控制，所有維護者與 Claude 工作階段共用。

不在本次範圍：任何頁面內容、版面或部署流程的修改。

## Capabilities

### New Capabilities
- `site-structure`: 雙語網址結構、六個主要頁面與導覽選單。
- `page-content`: 各頁面呈現的內容區塊與中英文內容同步。
- `seo-indexing`: canonical、description、robots、sitemap 與 hreflang 等搜尋引擎設定與檢查。
- `assets-and-styling`: 圖片、影片素材與全站樣式、佈景主題的維護規則。
- `motion-and-accessibility`: 進場動畫、減少動態效果與無 JavaScript 時的可讀性。
- `deployment`: 從分支、PR、私人預覽到 GitHub Pages 正式發布的流程。

### Modified Capabilities
（無）

## Impact

- 新增：`openspec/`、`.agents/skills/`、`.claude/skills/`（連結到 `.agents/skills/`）。
- 修改：`.gitignore`。
- 網站輸出（`public/`）與 GitHub Actions 不受影響。
