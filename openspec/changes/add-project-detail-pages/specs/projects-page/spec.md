# Spec Delta

## ADDED Requirements

### Requirement: Project detail page
每個研究計畫 SHALL 有獨立頁面，版面統一：頁首顯示狀態、類別、副標與計畫名稱；主欄依序顯示計畫摘要、關鍵數據、圖片、計畫目標與說明、研究內容、成果、介紹影片、相關論文與外部連結；側欄顯示計畫編號、執行期間、主持人、合作單位與研究方向。任一欄位未填時 SHALL 省略該區塊，不顯示空標題。

#### Scenario: 資料齊全的計畫
- **WHEN** 訪客開啟光纖陀螺儀計畫頁
- **THEN** 頁面顯示計畫編號 NSTC 114-2221-E-002-157、執行期間、關鍵數據、實驗平台與系統架構圖片，以及計畫衍生論文

#### Scenario: 資料較少的計畫
- **WHEN** 訪客開啟只有目標與研究內容的計畫頁
- **THEN** 頁面只顯示有內容的區塊，版面與其他計畫一致

### Requirement: Project video embed
計畫 MAY 設定 `video`（YouTube 影片 ID），計畫獨立頁 SHALL 在頁首顯示影片封面與播放鈕，點擊後才載入 youtube-nocookie 播放器；未啟用 JavaScript 時 SHALL 連到 YouTube。

#### Scenario: ChaboGPT 介紹影片
- **WHEN** 訪客開啟 ChaboGPT 計畫頁
- **THEN** 頁面內嵌 ChaboGPT 介紹影片

## MODIFIED Requirements

### Requirement: Grouped and filterable list
研究計畫頁 SHALL 依「執行中」「已完成」分組，以時間軸式的列呈現計畫（版面比照消息與活動頁）：每列左側顯示執行期間（未填時顯示狀態）與類別，中間顯示副標、計畫名稱、摘要與合作單位，右側顯示縮圖（選填）。整列 SHALL 連到該計畫的獨立頁。頁面 SHALL 提供分組的側邊導覽，並顯示各組數量。

#### Scenario: 開啟計畫
- **WHEN** 訪客點擊列表中的任一計畫列
- **THEN** 前往該計畫的獨立頁面

#### Scenario: 從研究方向頁連到計畫
- **WHEN** 訪客從研究方向頁的相關計畫連到 `/projects/#<slug>`
- **THEN** 頁面捲到該計畫列

## REMOVED Requirements

### Requirement: Detailed project entries
**Reason**: 使用者希望計畫像活動一樣以時間軸列表呈現並可點開，詳細內容改放在計畫獨立頁。
**Migration**: 由 Grouped and filterable list 與 Project detail page 規範。
