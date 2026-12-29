# projects-page Specification

## Purpose

定義研究計畫的內容結構、執行中與已完成的分組呈現，以及計畫與研究方向之間的連結，使計畫狀態變更只需修改一個欄位，不需要搬移頁面內容。

## Requirements

### Requirement: Project content model
每個研究計畫 SHALL 是 `content/projects/` 下的一個內容檔，包含標題、狀態（ongoing／completed）、類別與計畫概述；合作單位為選填。

#### Scenario: 計畫結案
- **WHEN** 維護者把計畫的 `status` 改為 `completed`
- **THEN** 計畫自動移到「已完成計畫」分組，不需要搬移 HTML

### Requirement: Grouped project list
研究計畫頁 SHALL 依「執行中」「已完成」分兩區列出計畫並顯示各區數量，以時間軸式的列呈現：每列左側顯示執行期間（未填時顯示狀態）與類別，中間顯示副標、計畫名稱、摘要與合作單位，右側顯示縮圖（選填）。整列 SHALL 連到該計畫的獨立頁，頁面 SHALL 提供分區的側邊導覽。未啟用 JavaScript 時所有計畫 SHALL 仍然可見。

#### Scenario: 開啟研究計畫頁
- **WHEN** 訪客開啟研究計畫頁
- **THEN** 先看到執行中計畫，再看到已完成計畫，兩區標題旁都有數量

#### Scenario: 無 JavaScript
- **WHEN** 瀏覽器停用 JavaScript
- **THEN** 兩區與所有計畫都顯示，每列仍可連到計畫獨立頁

#### Scenario: 開啟計畫
- **WHEN** 訪客點擊列表中的任一計畫列
- **THEN** 前往該計畫的獨立頁面

#### Scenario: 從研究方向頁連到計畫
- **WHEN** 訪客從研究方向頁的相關計畫連到 `/projects/#<slug>`
- **THEN** 頁面捲到該計畫列

### Requirement: Project investigators
計畫 MAY 設定 `investigators`（主持人與共同主持人），有設定時 SHALL 顯示在計畫獨立頁的頁首；未設定時 SHALL 省略該欄。

#### Scenario: 顯示主持人
- **WHEN** 訪客開啟有設定主持人的計畫頁
- **THEN** 頁首顯示計畫主持人

### Requirement: 研究計畫獨立頁
每個研究計畫 SHALL 有獨立頁面，版面統一：頁首集中顯示狀態、類別、計畫名稱、副標，以及合作單位、執行期間、主持人、計畫編號與研究方向；內容使用整列寬度，依序顯示主視覺（影片或圖片）與並排的計畫摘要、關鍵數據、圖片、計畫說明、研究內容、成果、相關論文與外部連結。任一欄位未填時 SHALL 省略該區塊，不顯示空標題。執行中、尚未公開的計畫 MUST 只呈現已公開的簡短介紹，不放申請書或未公開的技術內容。

#### Scenario: 資料齊全的計畫
- **WHEN** 訪客開啟光纖陀螺儀計畫頁
- **THEN** 頁面顯示計畫編號 NSTC 114-2221-E-002-157、執行期間、關鍵數據、圖片與計畫衍生論文

#### Scenario: 資料較少的計畫
- **WHEN** 訪客開啟只有摘要與研究內容的計畫頁
- **THEN** 頁面只顯示有內容的區塊，版面與其他計畫一致

### Requirement: 研究計畫影片
計畫 MAY 設定 `video`（YouTube 影片 ID），計畫獨立頁 SHALL 在主視覺位置顯示影片封面與播放鈕；頁面直接開啟且訪客未要求減少動態時，影片進入畫面後 SHALL 以靜音自動循環播放（youtube-nocookie），未啟用 JavaScript 時 SHALL 連到 YouTube。圖片區的本機短片 SHALL 靜音自動循環播放。

#### Scenario: ChaboGPT 介紹影片
- **WHEN** 訪客開啟 ChaboGPT 計畫頁
- **THEN** 介紹影片靜音自動循環播放，圖片區的兩段短片也自動循環播放

#### Scenario: 減少動態
- **WHEN** 訪客的系統設定為減少動態
- **THEN** 影片不自動播放，保留封面與播放鈕

### Requirement: 計畫獨立頁標題排版
計畫獨立頁的頁首 SHALL 把麵包屑與狀態放在標題上方，標題使用整列寬度，放得下時 MUST 不分行。中文計畫 SHALL 設定標題詞組，標題放不下時 SHALL 只在詞組之間換行，不從詞語中間斷開。

#### Scenario: 桌機寬度
- **WHEN** 訪客以 1024px 以上寬度開啟中文 ChaboGPT 計畫頁
- **THEN** 計畫名稱顯示為一行

#### Scenario: 手機寬度
- **WHEN** 訪客以 390px 寬度開啟中文 ChaboGPT 計畫頁
- **THEN** 計畫名稱在「之」後換行，「材料」不被拆開

### Requirement: 研究內容以編號卡片呈現
計畫獨立頁的研究內容 SHALL 以編號卡片呈現，桌機並排、手機單欄；成果、相關論文等區塊 SHALL 在桌機以左側標題、右側內容的兩欄呈現，手機上下排列。

#### Scenario: 桌機瀏覽資料較少的計畫
- **WHEN** 訪客以 1280px 寬度開啟只有摘要與三項研究內容的計畫頁
- **THEN** 三張編號卡片並排，內容使用整列寬度，右側沒有空白側欄

#### Scenario: 手機瀏覽
- **WHEN** 訪客以 390px 寬度開啟任一計畫頁
- **THEN** 卡片單欄排列，頁面沒有水平捲動
