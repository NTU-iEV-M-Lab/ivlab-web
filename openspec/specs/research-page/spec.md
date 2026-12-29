# research-page Specification

## Purpose

定義研究方向頁依五個研究方向分組，每個方向呈現研究範疇、研究主題、代表性論文與相關計畫，並提供方向導覽，讓訪客快速了解實驗室進行中的研究。

## Requirements

### Requirement: Research directions with project cards
研究方向頁 SHALL 依五個研究方向分組。每個方向 SHALL 顯示編號、名稱、一到兩句的研究範疇與一行研究主題關鍵字，並列出代表性論文與相關計畫；寬螢幕以兩欄呈現（左欄範疇、右欄論文與計畫），窄螢幕單欄；不使用卡片，也不顯示圖片或影片。

#### Scenario: 開啟研究方向頁
- **WHEN** 訪客開啟研究方向頁
- **THEN** 先看到簡介與五個方向的導覽，接著依序是各方向的範疇、研究主題、代表性論文與相關計畫

#### Scenario: 從導覽跳到方向
- **WHEN** 訪客點擊導覽中的某個方向
- **THEN** 頁面捲到該方向的區塊

### Requirement: Research intro
研究方向頁 SHALL 在方向前顯示一段簡介，說明此頁為進行中的研究，過去成果見首頁。

#### Scenario: 簡介位置
- **WHEN** 訪客開啟研究方向頁
- **THEN** 簡介出現在方向導覽之前

### Requirement: Representative papers and related projects
每個方向 SHALL 列出代表性論文，論文題目 SHALL 使用原始英文題目、不翻譯，並顯示年份與發表處；審查中的論文 SHALL 標示狀態而不顯示期刊；已接受但尚未刊出的論文 SHALL 顯示期刊名稱並標示已接受，年份在刊出前 MAY 省略。方向 MAY 列出相關計畫，有對應計畫頁的項目 SHALL 連到該語言研究計畫頁的對應計畫。

#### Scenario: 中文頁的論文題目
- **WHEN** 訪客在中文研究方向頁瀏覽代表性論文
- **THEN** 看到論文的原始英文題目、年份與發表處

#### Scenario: 已接受但尚未刊出的論文
- **WHEN** 訪客在研究方向頁瀏覽 Physical AI 的代表性論文
- **THEN** ChaboGPT 論文顯示期刊名稱並標示已接受，不再標示審查中

#### Scenario: 英文頁的計畫連結
- **WHEN** 訪客在英文研究方向頁點擊相關計畫
- **THEN** 前往英文研究計畫頁的對應計畫
