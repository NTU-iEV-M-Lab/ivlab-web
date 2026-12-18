## ADDED Requirements

### Requirement: Grouped project list
研究計畫頁 SHALL 依「執行中」「已完成」分兩區列出計畫並顯示各區數量；任一區沒有計畫時 SHALL 保留標題並顯示空狀態。未啟用 JavaScript 時所有計畫 SHALL 仍然可見。

#### Scenario: 開啟研究計畫頁
- **WHEN** 訪客開啟研究計畫頁
- **THEN** 先看到執行中計畫，再看到已完成計畫，兩區標題旁都有數量

#### Scenario: 無 JavaScript
- **WHEN** 瀏覽器停用 JavaScript
- **THEN** 兩區與所有計畫都顯示，已完成計畫可手動展開

## REMOVED Requirements

### Requirement: Grouped and filterable list
**Reason**: 網站上已沒有「全部／執行中／已完成」篩選，已完成計畫也不再只列標題（#4）。
**Migration**: 分組與數量見 Grouped project list；計畫內容見 Detailed project entries。

### Requirement: Project investigators
**Reason**: 主持人欄位屬於尚未合併的研究計畫獨立頁改版（#7），目前網站沒有這個功能。
**Migration**: 由該 PR 的 change 新增。
