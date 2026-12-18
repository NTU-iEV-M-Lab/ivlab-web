# page-content Specification

## Purpose

定義指導教授、實驗室成員與發表文章頁必須呈現的內容，以及全站中英文內容同步的規則；首頁、研究方向、研究計畫與消息活動頁分別見 home-layout、research-page、projects-page 與 news-events。

## Requirements

### Requirement: 中英文內容同步
每個主要頁面的中文（`_index.zh.md`）與英文（`_index.en.md`）內容 SHALL 呈現相同的區塊與項目；新增、修改或刪除內容時 MUST 同時更新兩種語言。

#### Scenario: 新增一筆內容
- **WHEN** 維護者在中文頁面新增一位成員、一篇論文或一項計畫
- **THEN** 英文頁面在同一次變更中也新增對應項目

### Requirement: 指導教授頁
指導教授頁 SHALL 呈現指導教授的姓名、照片、學經歷、研究專長與公開聯絡資訊。

#### Scenario: 查看教授資訊
- **WHEN** 訪客開啟指導教授頁
- **THEN** 頁面顯示李綱博士的學經歷、研究專長與聯絡方式

### Requirement: 實驗室成員頁
成員頁 SHALL 分類列出實驗室成員，並以照片輪播呈現實驗室活動；桌面版為照片與名單雙欄，窄螢幕改為上下排列。

#### Scenario: 桌面版版面
- **WHEN** 訪客以寬螢幕開啟成員頁
- **THEN** 照片輪播與成員名單左右並排

#### Scenario: 手機版版面
- **WHEN** 訪客以手機寬度開啟成員頁
- **THEN** 照片輪播與成員名單上下排列，且沒有水平捲動

#### Scenario: 操作照片輪播
- **WHEN** 訪客使用左右按鈕、圓點、縮圖或鍵盤切換照片
- **THEN** 輪播切換到對應照片並顯示說明文字

### Requirement: 發表文章頁
發表文章頁 SHALL 依類別列出研究成果：期刊論文、國際會議論文、國內會議論文與技術報告。

#### Scenario: 依類別瀏覽
- **WHEN** 訪客開啟發表文章頁
- **THEN** 頁面依上述四個類別分段列出文章
