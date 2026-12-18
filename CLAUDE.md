# 給 Claude 與其他 AI 助手的說明

本網站以 OpenSpec（spec-driven）開發與管理。專案說明與規則在 `openspec/config.yaml`，目前網站的規格在 `openspec/specs/`。

## 每次更新的流程

1. 先用 `/openspec-propose` 建立 change（proposal、spec delta、tasks），不要直接改網站。
2. 在 main 以外的新分支實作（`/openspec-apply-change`），中英文內容同步修改。
3. 以 Hugo 建置，並執行 `python3 scripts/check_seo.py <輸出目錄> --mode production`（開發建置用 `--mode development`）。
4. 開 PR，把改過的頁面建置成只有維護者看得到的私人預覽，連結交給維護者。
5. 維護者明確確認預覽後才合併 PR，合併後 `/openspec-archive-change` 把 change 併入 `openspec/specs/`。

OpenSpec CLI：`npm install -g @fission-ai/openspec`，常用指令 `openspec list`、`openspec validate --strict`、`openspec archive <change>`。
