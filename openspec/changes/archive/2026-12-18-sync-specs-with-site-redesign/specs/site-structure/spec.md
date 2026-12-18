## RENAMED Requirements

- FROM: `### Requirement: 六個主要頁面`
- TO: `### Requirement: 主要頁面`

## MODIFIED Requirements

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
