# Design

## Context

本次只建立規格，不改網站。規格內容取自現有的 hugo.toml、content/、layouts/、static/、scripts/check_seo.py、.github/workflows/hugo.yml 及 README 等說明文件。

## Decisions

- **以一個 change 建立基準，再 archive**：用 ADDED Requirements 描述現況，archive 後寫入 `openspec/specs/`。這樣第一筆紀錄也走完整的 OpenSpec 流程，之後的變更都以 MODIFIED/ADDED/REMOVED 對照這份基準。
- **規格使用繁體中文**：`config.yaml` 設定 `Language: zh-TW`，結構標題與 SHALL/MUST 保留英文，讓 `openspec validate` 能正常判讀。
- **Skills 放在專案內**：`openspec init --scope project` 把 skills 放在 `.agents/skills/`，並以相對連結放進 `.claude/skills/`，雲端或其他電腦上的 Claude 工作階段 clone 後即可使用 `/openspec-propose` 等指令。
- **只寫可觀察的行為**：例如頁面網址、雙語對應、SEO 輸出與驗證規則；具體數字（如計畫數量、成員人數）屬於內容，會經常變動，不寫進規格。

## Risks / Trade-offs

- 基準規格是依程式碼與文件整理，若有與實際網站不符之處，之後以 change 修正。
