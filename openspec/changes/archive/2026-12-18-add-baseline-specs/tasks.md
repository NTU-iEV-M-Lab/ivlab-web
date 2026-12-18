# Tasks

## 1. 初始化 OpenSpec

- [x] 1.1 執行 `openspec init --tools claude --scope project --language zh-TW`
- [x] 1.2 在 `openspec/config.yaml` 寫入專案說明、網站更新流程與 proposal/tasks 規則
- [x] 1.3 調整 `.gitignore`，讓 `openspec/` 與 `.claude/skills/` 納入版本控制

## 2. 建立基準 specs

- [x] 2.1 依現有網站撰寫六項 capability 的 spec
- [x] 2.2 `openspec validate --strict` 通過

## 3. 驗證與交付

- [x] 3.1 確認網站檔案未被修改，Hugo 建置與 check_seo.py 結果不變
- [x] 3.2 開 PR，並將規格整理成私人預覽給維護者確認
- [x] 3.3 archive 本 change，產生 `openspec/specs/`
