# Spec Delta

## ADDED Requirements

### Requirement: Detailed project entries
執行中計畫 SHALL 以卡片呈現狀態、類別、計畫名稱、計畫目標與研究內容，並在底部顯示合作單位（選填）與所屬研究方向連結。已完成計畫 SHALL 收成可展開的清單，收合時只顯示名稱、類別與合作單位，展開後顯示計畫目標、研究內容、成果與外部報導連結。計畫頁 SHALL NOT 顯示 YouTube 影片連結。

#### Scenario: 已完成計畫預設收合
- **WHEN** 訪客開啟研究計畫頁
- **THEN** 已完成計畫只顯示一行名稱，點開後才看到完整說明

#### Scenario: 從研究方向頁連到已完成計畫
- **WHEN** 訪客從研究方向頁的相關計畫連到某個已完成計畫
- **THEN** 該計畫自動展開並捲到畫面中

#### Scenario: 從計畫連到研究方向
- **WHEN** 訪客點擊計畫的研究方向
- **THEN** 前往研究方向頁並捲到對應方向

## REMOVED Requirements

### Requirement: Completed projects as titles
**Reason**: 使用者希望已完成計畫也要說明計畫內容。
**Migration**: 改由 Detailed project entries 規範，已完成計畫使用與執行中相同的詳細版面。
