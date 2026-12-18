## ADDED Requirements

### Requirement: Horizontal navigation at narrow widths
頂部導覽 SHALL 在所有寬度維持上方橫列的樣式，不再在 1180px 以下收合成全螢幕或雙欄選單。中文版 1101px 以上（英文版 1181px 以上）導覽與品牌同一列；更窄時品牌與語言切換在第一列，導覽成為第二列；700px 以下時導覽項目 SHALL 全部直接顯示（必要時換行），不需左右滑動。目前所在頁面（含其下的子頁面，例如活動單頁）以底線標示。兩列時往下捲動 SHALL 只收起品牌那一列，導覽列 SHALL 一直留在畫面頂端；往上捲動超過 24px SHALL 讓品牌列再出現。

#### Scenario: 平板寬度瀏覽
- **WHEN** 訪客以 820px 寬開啟任一頁
- **THEN** 頂部列顯示品牌、語言切換，以及下方一整列的導覽連結，沒有漢堡按鈕

#### Scenario: 手機看活動單頁
- **WHEN** 訪客在 390px 手機開啟一則活動
- **THEN** 七個導覽項目全部可見，「消息與活動」標示為目前頁面

### Requirement: Compact mobile header
寬度 700px 以下時，品牌 SHALL 不超過兩行，語言切換 SHALL 以簡短代號（EN／中）顯示並保留完整語言名稱給輔助技術。

#### Scenario: 360px 手機
- **WHEN** 訪客在 360px 寬的手機開啟首頁
- **THEN** 品牌與語言切換在同一列，名稱不超過兩行

### Requirement: Sticky swipeable in-page navigation
寬度 700px 以下時，頁內目錄（研究方向、發表文章、消息與活動）SHALL 以單列、可左右滑動的標籤呈現，並在捲動時固定在頂部列下方。

#### Scenario: 在發表文章頁跳到國際會議
- **WHEN** 訪客捲到頁面中段後點「International Conference Papers」標籤
- **THEN** 頁面捲到該分類標題，標題不被頂部列或標籤列遮住

### Requirement: Collapsible long lists on mobile
寬度 700px 以下且有 JavaScript 時，下列清單 SHALL 只先顯示前幾項，並在清單後提供「顯示全部（共 N 項）」按鈕，按下後展開全部且按鈕改為「收合」：
- 首頁每個亮點的媒體報導：前 3 則
- 研究方向每個方向的代表性論文：前 3 篇
- 發表文章每一類：前 5 篇
寬度大於 700px 或沒有 JavaScript 時 SHALL 顯示全部內容。

#### Scenario: 展開杜拜挑戰賽的媒體報導
- **WHEN** 訪客在手機上看首頁杜拜挑戰賽亮點並按「顯示全部（共 10 則）」
- **THEN** 10 則報導全部出現，按鈕變成「收合」

### Requirement: Mobile highlight cards
寬度 700px 以下時，首頁亮點成果 SHALL 不再有卡片外框與左右內距，讓文字使用整個內容寬度；同一亮點的影片 SHALL 以可左右滑動的單列呈現，下一支影片露出一部分提示可滑動。

#### Scenario: 手機看首頁亮點
- **WHEN** 訪客在 390px 手機捲到亮點成果
- **THEN** 內文寬度與頁面其他段落一致，兩支影片並排在一條可左右滑動的列上

### Requirement: Mobile professor profile
寬度 700px 以下時，指導教授頁 SHALL 把照片、姓名與職稱置中；教授電話 SHALL 是可點擊撥號的連結。

#### Scenario: 手機點教授電話
- **WHEN** 訪客在手機上點教授聯絡電話
- **THEN** 手機開啟撥號畫面並帶入 +886 2 3366 4516

### Requirement: Proportional mobile type scale
寬度 700px 以下時，全站字級 SHALL 改用一套以 390px 為基準、隨螢幕寬度等比縮放的字級（約 1.2 倍級距）：首頁主標約 30px、頁面標題約 26px、段落標題約 21px、小標約 18px、內文約 16px、說明文字約 14px、註記約 13px，在 360px 寬時同比例縮小。內文類段落（亮點說明、研究範疇、聯絡資訊）SHALL 使用內文字級，不得縮成說明文字。

#### Scenario: 390px 手機看研究方向
- **WHEN** 訪客在 390px 手機開啟研究方向頁
- **THEN** 頁面標題約 26px、方向標題約 21px、研究範疇說明約 16px，層級比例一致
