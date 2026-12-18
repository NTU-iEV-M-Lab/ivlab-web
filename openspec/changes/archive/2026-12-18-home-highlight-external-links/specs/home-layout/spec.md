# Spec Delta

## ADDED Requirements

### Requirement: Highlight links are external
首頁亮點卡片的連結 SHALL 只連到外部網站的報導，並在新分頁開啟；卡片 SHALL NOT 連回本站內部頁面，也 SHALL NOT 列出 YouTube 影片連結（影片已嵌在卡片中）。每則連結 SHALL 標示媒體來源，清單上方標示「媒體報導」。

#### Scenario: 點擊亮點連結
- **WHEN** 訪客點擊首頁亮點卡片右側的任一連結
- **THEN** 在新分頁開啟外部報導，而不是本站頁面或 YouTube
