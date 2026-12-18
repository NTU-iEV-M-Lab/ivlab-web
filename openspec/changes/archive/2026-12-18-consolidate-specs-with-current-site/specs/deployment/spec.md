## ADDED Requirements

### Requirement: 每日自動重建
GitHub Actions SHALL 每天臺灣時間 00:10 自動重建並發布網站，讓已結束的活動移到過去活動、報名連結自動隱藏，並重新讀取中心活動清單，不需要人工修改。

#### Scenario: 活動隔天
- **WHEN** 一場活動在前一天結束
- **THEN** 當天凌晨的自動重建後，正式網站將它列在過去活動
