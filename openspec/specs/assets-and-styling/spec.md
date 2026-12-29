# assets-and-styling Specification

## Purpose

定義圖片、影片等素材的放置與引用方式，以及全站樣式、佈景主題與第三方程式的維護規則，讓網站維持輕量、載入快速且容易維護。

## Requirements

### Requirement: 圖片素材
網站圖片 SHALL 放在 `static/images/`，單張檔案 MUST 不超過 300 KB；內容中以 `/images/<檔名>` 引用，由版型自動加上 `/ivlab-web/` 子路徑。

#### Scenario: 新增照片
- **WHEN** 維護者新增一張照片到網站
- **THEN** 照片先壓縮到 300 KB 以內，放在 `static/images/`，並在中英文內容中以 `/images/<檔名>` 引用

### Requirement: 影片素材
網站影片 SHALL 使用 `.mp4` 格式放在 `static/videos/`，內容中以 `/videos/<檔名>` 引用；自動播放的影片 MUST 靜音，並以同名 `.jpg` 作為封面圖。

#### Scenario: 引用影片
- **WHEN** 首頁亮點加入一支新影片
- **THEN** 影片與同名封面圖放在 `static/videos/`，正式網站上可正常播放

### Requirement: 全站樣式集中管理
全站樣式 SHALL 集中在 `static/css/custom.css`（共用字級與元件）與 `static/css/layout.css`（頁面版面），並由 `hugo.toml` 的 `custom_css` 載入；內容 Markdown 檔 MUST 不包含 `<style>` 或 `<script>` 標籤。

#### Scenario: 調整樣式
- **WHEN** 維護者需要修改某個區塊的外觀
- **THEN** 修改寫在上述兩個樣式檔之一，而不是寫在內容檔中

### Requirement: 不修改佈景主題原始檔
`themes/ananke/` 內的檔案 SHALL 保持原樣；需要調整的版型 MUST 以 `layouts/` 下的同名檔案覆蓋。

#### Scenario: 修改導覽列
- **WHEN** 需要調整導覽列
- **THEN** 修改 `layouts/partials/site-navigation.html`，`themes/ananke/` 沒有變動

### Requirement: 不使用外部執行期依賴
網站 SHALL 不在瀏覽器端從 CDN 載入程式或字型；需要的第三方程式 MUST 以固定版本放在 `static/js/vendor/`，並保留授權與來源紀錄。例外是首頁亮點以 iframe 嵌入的 YouTube 影片（MUST 延遲載入並提供標題），以及直接引用中心網站網址的中心活動圖片。

#### Scenario: 離線載入第三方程式
- **WHEN** 訪客開啟任一頁面
- **THEN** 網站自己的 JavaScript 都從網站本身載入

#### Scenario: 嵌入影片
- **WHEN** 首頁亮點嵌入 YouTube 影片
- **THEN** iframe 設有 `title` 與 `loading="lazy"`

### Requirement: 網站圖示
每個頁面 SHALL 使用現行版本實驗室 logo 的圖形作為瀏覽器分頁圖示與手機主畫面圖示；分頁圖示 MUST 依瀏覽器回報的深淺色主題切換深色版與白色版，無法切換時 MUST 使用帶不透明底色的備用圖示。手機主畫面圖示 MUST 帶有不透明底色。網站 MUST 不保留舊版 logo 的圖檔。

#### Scenario: 淺色瀏覽器分頁
- **WHEN** 訪客以淺色介面的瀏覽器開啟任一中文或英文頁面
- **THEN** 分頁顯示深色圖形、透明背景的新版實驗室圖示

#### Scenario: 深色瀏覽器分頁
- **WHEN** 訪客以深色介面的瀏覽器開啟任一中文或英文頁面
- **THEN** 分頁顯示白色圖形、透明背景的新版實驗室圖示

#### Scenario: 瀏覽中切換主題
- **WHEN** 訪客開著頁面時切換瀏覽器的深淺色主題
- **THEN** 不需重新整理，頁面改用對應主題的圖示

#### Scenario: 停用 JavaScript
- **WHEN** 訪客的瀏覽器停用 JavaScript
- **THEN** 頁面使用深綠色底、白色圖形的備用圖示

#### Scenario: 加入手機主畫面
- **WHEN** 訪客把網站加入手機主畫面
- **THEN** 主畫面顯示新版實驗室圖示，而不是網頁截圖或舊版 logo
