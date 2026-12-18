# Spec Delta

## Purpose
定義研究計畫的內容結構與列表呈現，使計畫狀態變更只需修改一個欄位。

## ADDED Requirements

### Requirement: Project content model
每個研究計畫 SHALL 是 `content/projects/` 下的一個內容檔，包含標題、狀態（ongoing／completed）、類別與計畫概述；合作單位為選填。

#### Scenario: 計畫結案
- **WHEN** 維護者把計畫的 `status` 改為 `completed`
- **THEN** 計畫自動移到「已完成計畫」分組，不需要搬移 HTML

### Requirement: Grouped and filterable list
研究計畫頁 SHALL 依「執行中」「已完成」分組列出計畫：執行中計畫以卡片呈現概述與標籤，已完成計畫只列出標題，並顯示各組數量與類別標籤；頁面 SHALL 提供「全部／執行中／已完成」篩選，未啟用 JavaScript 時顯示全部計畫。

#### Scenario: 篩選執行中
- **WHEN** 訪客選擇「執行中」
- **THEN** 只顯示狀態為執行中的計畫

#### Scenario: 無 JavaScript
- **WHEN** 瀏覽器停用 JavaScript
- **THEN** 所有分組與計畫都顯示，篩選按鈕隱藏

### Requirement: Project investigators
計畫 MAY 在 front matter 設定 `investigators`（主持人與共同主持人），列表卡片 SHALL 在標籤下方顯示。

#### Scenario: 臺中港計畫
- **WHEN** 訪客檢視臺中港計畫卡片
- **THEN** 卡片顯示主持人詹魁元教授與共同主持人李綱教授

### Requirement: Completed projects as titles
已完成計畫 SHALL 只列出計畫標題，不顯示概述、標籤或影片；每個標題保留以內容檔名為 id 的錨點。

#### Scenario: 計畫結案後
- **WHEN** 計畫的 `status` 改為 `completed`
- **THEN** 它在已完成分組中只以一行標題出現
