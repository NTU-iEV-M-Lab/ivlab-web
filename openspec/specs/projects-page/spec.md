# projects-page Specification

## Purpose

定義研究計畫的內容結構、執行中與已完成的分組呈現，以及計畫與研究方向之間的連結，使計畫狀態變更只需修改一個欄位，不需要搬移頁面內容。

## Requirements

### Requirement: Project content model
每個研究計畫 SHALL 是 `content/projects/` 下的一個內容檔，包含標題、狀態（ongoing／completed）、類別與計畫概述；合作單位為選填。

#### Scenario: 計畫結案
- **WHEN** 維護者把計畫的 `status` 改為 `completed`
- **THEN** 計畫自動移到「已完成計畫」分組，不需要搬移 HTML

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

### Requirement: Grouped project list
研究計畫頁 SHALL 依「執行中」「已完成」分兩區列出計畫並顯示各區數量；任一區沒有計畫時 SHALL 保留標題並顯示空狀態。未啟用 JavaScript 時所有計畫 SHALL 仍然可見。

#### Scenario: 開啟研究計畫頁
- **WHEN** 訪客開啟研究計畫頁
- **THEN** 先看到執行中計畫，再看到已完成計畫，兩區標題旁都有數量

#### Scenario: 無 JavaScript
- **WHEN** 瀏覽器停用 JavaScript
- **THEN** 兩區與所有計畫都顯示，已完成計畫可手動展開
