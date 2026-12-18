# Proposal

## Why

基準規格建立之後，網站又合併了 PR #3 與 PR #4：首頁、研究方向與研究計畫頁重新排版，並新增「消息與活動」頁。這兩次修改沒有同步更新 `openspec/specs/`，現在規格與網站不一致。本 change 只把規格補到與目前 main 相符，不改動網站。

## What Changes

- 主要頁面由六個增為七個，導覽選單加入「消息與活動／News & Events」。
- 首頁改為照片背景的 Hero、即將舉行的活動、亮點成果與聯絡資訊。
- 研究方向頁改為五個研究方向，各自列出研究範疇、主題、代表性論文與相關計畫；不再以影片呈現。
- 研究計畫與專案頁改為一個計畫一個檔案，分成執行中（卡片）與已完成（可展開）兩區；舊的錨點（`#savlink`、`#section-1` 等）不再存在。
- 新增「消息與活動」頁與活動詳細頁，依建置日期自動分成即將舉行與過去活動。
- 全站樣式加入 `static/css/layout.css`；首頁亮點允許嵌入 YouTube 影片；影片可附同名封面圖。
- 部署流程加入每日自動重建。
- `openspec/config.yaml` 的專案說明同步更新。

不在本次範圍：任何網站頁面、樣式、內容或部署設定的修改；尚未合併的其他 PR 所做的修改，由各自的 change 處理。

## Capabilities

### New Capabilities
（無）

### Modified Capabilities
- `site-structure`: 主要頁面數量與導覽選單。
- `page-content`: 首頁、研究方向頁、研究計畫與專案頁的需求改寫；新增消息與活動頁、活動詳細頁。
- `assets-and-styling`: 影片封面、樣式檔與外部嵌入影片的規則。
- `deployment`: 新增每日自動重建。

## Impact

- 修改：`openspec/specs/` 下四份規格、`openspec/config.yaml`。
- 網站輸出與 GitHub Actions 不受影響。
