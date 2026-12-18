# Design

## Context

PR #3、#4 在導入 OpenSpec 的同時合併，沒有寫 change。本 change 依 main（249b533）的 hugo.toml、content/、layouts/、static/、.github/workflows/hugo.yml 與 scripts/check_seo.py 補寫規格。

## Decisions

- **以 MODIFIED / ADDED / REMOVED 對照基準規格**：保留需求名稱可對照的項目用 MODIFIED；「六個主要頁面」改名為「主要頁面」，用 RENAMED 後再 MODIFIED。
- **seo-indexing 不需修改**：check_seo.py 已加入 `news/`，但現有需求寫的是「每個主要頁面」，不受頁面數量影響。
- **只寫可觀察的行為**：計畫數量、活動篇數等內容數字不寫進規格。

## Risks / Trade-offs

- 若之後還有 PR 未經 change 就合併，規格會再次落後；CLAUDE.md 與 config.yaml 已要求先寫 change。
