# Spec Delta

## Purpose
讓研究方向頁依研究方向分組，每個方向下列出各自的計畫卡，使每支影片與其所屬計畫的說明出現在一起，不混用不同計畫的素材。

## ADDED Requirements

### Requirement: Research directions with project cards
研究方向頁 SHALL 依五個研究方向分組：自駕感知與定位安全、車輛動態與線控、多載具與無人機群、無人機飛控與系統、Physical AI。每個方向有編號、名稱與概述，其下為計畫卡；一張卡 SHALL 只對應一個計畫或一條論文主線。卡片寬螢幕三欄、中等寬度兩欄、窄螢幕單欄。

#### Scenario: 開啟研究方向頁
- **WHEN** 訪客開啟研究方向頁
- **THEN** 先看到簡介與五個方向的導覽，接著依序是各方向及其計畫卡

#### Scenario: 從導覽跳到方向
- **WHEN** 訪客點擊導覽中的某個方向
- **THEN** 頁面捲到該方向的區塊

### Requirement: Research intro
研究方向頁 SHALL 在方向前顯示一段簡介，說明此頁為進行中的研究，過去成果見首頁。

#### Scenario: 簡介位置
- **WHEN** 訪客開啟研究方向頁
- **THEN** 簡介出現在方向導覽之前

### Requirement: Card content, media and links
每張計畫卡 SHALL 顯示名稱，並 MAY 顯示發表處或合作單位、概述、媒材與連結。媒材可以是本地影片、圖片或 YouTube；第一個媒材顯示在卡片上方，其餘以縮圖連結放在卡片底部。影片若在同目錄有同名 `.jpg`，SHALL 以它作為預覽圖。沒有媒材的卡片只顯示文字。研究方向頁的 `showMedia: false` SHALL 讓所有卡片只顯示文字，媒材資料保留以便日後開啟。連結依語言輸出。

#### Scenario: 影片尚未載入
- **WHEN** 影片還沒開始播放
- **THEN** 顯示預覽圖，而不是黑畫面

#### Scenario: 英文頁的計畫連結
- **WHEN** 訪客在英文研究方向頁點擊卡片的計畫連結
- **THEN** 前往英文研究計畫頁的對應計畫卡片

#### Scenario: 暫時不顯示媒材
- **WHEN** 研究方向頁設定 `showMedia: false`
- **THEN** 所有計畫卡只顯示名稱、發表處、概述與連結，不載入任何圖片或影片
