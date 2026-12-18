# Spec Delta

## ADDED Requirements

### Requirement: 內嵌影片自動循環播放
頁面內容中的 YouTube 內嵌影片 SHALL 以靜音自動循環播放；瀏覽器要求自動播放必須靜音，訪客可在播放器上自行開啟聲音。訪客的系統設定為減少動態時，影片 MUST NOT 自動播放。

#### Scenario: 開啟首頁
- **WHEN** 訪客開啟首頁並捲到研究影片
- **THEN** YouTube 影片靜音自動播放，播完後從頭循環

#### Scenario: 減少動態
- **WHEN** 訪客的系統設定為減少動態
- **THEN** 影片不自動播放，訪客可手動點擊播放
