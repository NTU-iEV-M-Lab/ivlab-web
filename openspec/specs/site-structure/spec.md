# site-structure Specification

## Purpose

定義實驗室網站的雙語網址結構、七個主要頁面、導覽選單、語言切換與頁尾連結，讓訪客能以中文或英文瀏覽同一組頁面。

## Requirements

### Requirement: 雙語網址結構
網站 SHALL 以繁體中文為預設語言放在網站根路徑（`/ivlab-web/`），英文版放在 `/ivlab-web/en/` 之下，每個中文頁面都 MUST 有對應的英文頁面。

#### Scenario: 中文為預設語言
- **WHEN** 訪客開啟 `https://ntu-iev-m-lab.github.io/ivlab-web/`
- **THEN** 網站顯示中文首頁，`<html lang>` 為 `zh-tw`

#### Scenario: 英文版對應頁面
- **WHEN** 訪客開啟任一中文頁面在 `/en/` 之下的同名路徑
- **THEN** 網站顯示同一頁面的英文內容，`<html lang>` 為 `en`

### Requirement: 主要頁面
網站 SHALL 提供七個主要頁面：首頁（`/`）、指導教授（`/professor/`）、實驗室成員（`/member/`）、發表文章（`/publication/`）、研究方向（`/research/`）、研究計畫與專案（`/projects/`）、消息與活動（`/news/`），中英文共 14 個網址。

#### Scenario: 主要頁面可直接開啟
- **WHEN** 建置完成後開啟任一主要頁面的中文或英文網址
- **THEN** 該網址存在且顯示對應頁面內容

### Requirement: 導覽選單
每個頁面 SHALL 顯示主要導覽選單，依序列出七個主要頁面，並使用目前語言的頁面名稱。

#### Scenario: 中文導覽
- **WHEN** 訪客瀏覽中文頁面
- **THEN** 選單依序顯示「主頁、指導教授、實驗室成員、發表文章、研究方向、研究計畫與專案、消息與活動」

#### Scenario: 英文導覽
- **WHEN** 訪客瀏覽英文頁面
- **THEN** 選單依序顯示「Home、Professor、Members、Publications、Research、Research Projects、News & Events」

### Requirement: 語言切換
每個頁面 SHALL 提供語言切換，切換後 MUST 停留在同一個頁面的另一種語言版本。

#### Scenario: 從中文切到英文
- **WHEN** 訪客在中文「實驗室成員」頁點選英文
- **THEN** 網站開啟英文「Members」頁，而不是英文首頁

### Requirement: 頁尾相關網站
頁尾 SHALL 提供相關網站連結，至少包含國立臺灣大學無人載具研發設計中心網站，並以新分頁開啟。

#### Scenario: 開啟中心網站
- **WHEN** 訪客點選頁尾的無人載具研發設計中心連結
- **THEN** 瀏覽器在新分頁開啟 `https://ntu-iev-m-lab.github.io/UVRDC_web/`
