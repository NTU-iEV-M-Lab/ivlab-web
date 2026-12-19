# mobile-layout Specification

## Purpose

定義 1180px 以下（平板與手機）的版面：頂部列與導覽、頁內目錄、長清單收合、首頁亮點與影片播放、主視覺、各頁細節、成員輪播與手機字級，讓窄螢幕好讀好點，且 1181px 以上的桌機版不受影響。

## Requirements

### Requirement: Horizontal navigation at narrow widths
701px 以上時，頂部導覽 SHALL 維持上方橫列的樣式，不收合成選單。中文版 1101px 以上（英文版 1181px 以上）導覽與品牌同一列；更窄時品牌與語言切換在第一列，導覽成為第二列，往下捲動 SHALL 只收起品牌那一列，導覽列 SHALL 一直留在畫面頂端，往上捲動超過 24px SHALL 讓品牌列再出現。目前所在頁面（含其下的子頁面，例如活動單頁）以底線標示。

#### Scenario: 平板寬度瀏覽
- **WHEN** 訪客以 820px 寬開啟任一頁
- **THEN** 頂部列顯示品牌、語言切換，以及下方一整列的導覽連結，沒有選單按鈕

### Requirement: Compact mobile header
寬度 700px 以下時，頂部列 SHALL 只有一列（約 56px 高）：品牌、語言切換（以 EN／中 顯示並保留完整語言名稱給輔助技術）與選單按鈕。按下選單按鈕 SHALL 在頂部列下方展開精簡的單欄選單（每項至少 48px 高、靠左、目前頁面以色條標示），SHALL NOT 使用全螢幕或雙欄樣式；點選項目、點選單外或按 Esc SHALL 關閉選單。沒有 JavaScript 時導覽項目 SHALL 直接排在品牌下方。品牌文字 SHALL 不小於 13px。

#### Scenario: 手機開選單
- **WHEN** 訪客在 390px 手機開啟一則活動並按選單按鈕
- **THEN** 頂部列下方出現七個項目的單欄清單，「消息與活動」以色條標示為目前頁面

#### Scenario: 360px 手機
- **WHEN** 訪客在 360px 寬的手機開啟首頁
- **THEN** 品牌、語言切換與選單按鈕在同一列，頁面沒有水平捲動

### Requirement: Sticky swipeable in-page navigation
寬度 700px 以下時，頁內目錄（研究方向、發表文章、消息與活動）SHALL 以單列、可左右滑動的標籤呈現，並在捲動時固定在頂部列下方。名稱很長的標籤 SHALL 改用簡短名稱（研究方向如「自動駕駛」「線控底盤」，發表文章如「期刊論文」「國際會議」），桌機仍顯示完整名稱；還能往右滑時，標籤列右側 SHALL 以淡出提示，滑到最右邊時取消淡出。每個標籤的可點擊範圍 SHALL 至少 44px 高。

#### Scenario: 在發表文章頁跳到國際會議
- **WHEN** 訪客捲到頁面中段後點「國際會議」標籤
- **THEN** 頁面捲到該分類標題，標題不被頂部列或標籤列遮住

#### Scenario: 研究方向標籤
- **WHEN** 訪客在 390px 手機開啟研究方向頁
- **THEN** 標籤列顯示「01 自動駕駛」「02 線控底盤」等短名稱，右側淡出提示還有更多標籤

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
寬度 700px 以下時，首頁亮點成果 SHALL 不再有卡片外框與左右內距，讓文字使用整個內容寬度；標題與說明的間距在三則亮點中 SHALL 一致。影片與照片 SHALL 以全寬上下排列，不得左右滑動或切掉一半。有 JavaScript 時，每則亮點 SHALL 只先顯示第一支影片，其餘影片收在「再看一支：〈影片說明〉」按鈕後，按下才展開；沒有 JavaScript 或寬度大於 700px 時 SHALL 顯示全部影片。

#### Scenario: 手機看首頁亮點
- **WHEN** 訪客在 390px 手機捲到臺中港亮點
- **THEN** 第一支影片以全寬顯示，下方是「再看一支：臺中港自動駕駛跨運車影片（二）」按鈕

#### Scenario: 展開第二支影片
- **WHEN** 訪客按下「再看一支」
- **THEN** 第二支影片出現在第一支下方，按鈕消失

### Requirement: Video playback on mobile and desktop
自動播放的本機短片 SHALL 只在進入畫面時播放、離開畫面時暫停；訪客自己按暫停後 SHALL NOT 再被自動播放。首頁與計畫頁的本機短片 SHALL 有播放控制列（暫停、全螢幕）。內嵌 YouTube 影片的 `title`、`loading` 屬性與網址參數 SHALL NOT 重複。

#### Scenario: 捲過杜拜影片
- **WHEN** 訪客捲過首頁杜拜亮點的短片後繼續往下
- **THEN** 短片在離開畫面時暫停，捲回來時繼續播放

#### Scenario: 看 ChaboGPT 動畫
- **WHEN** 訪客在手機開啟 ChaboGPT 計畫頁
- **THEN** 兩段動畫依原始 16:9 比例全寬顯示，沒有上下白邊，並可按全螢幕放大

### Requirement: Mobile home hero
寬度 700px 以下時，首頁主視覺照片 SHALL 約 210px 高；701–1000px 時照片在上、文字在下，漸層 SHALL NOT 蓋住照片中的人物。照片說明 SHALL 放在深色底上，與背景的對比足以閱讀。

#### Scenario: 平板看首頁
- **WHEN** 訪客以 768px 寬開啟首頁
- **THEN** 團隊合照完整顯示在上方，標題與按鈕在照片下方

### Requirement: Mobile page details
寬度 700px 以下時：
- 麵包屑 SHALL 隱藏與頁面標題重複的最後一項；只有「主頁」一項時整列隱藏。
- 活動單頁的類型、日期、地點 SHALL 一項一行，不用「·」分隔。
- 計畫單頁 SHALL 先顯示計畫基本資料，「回到研究計畫」連結 SHALL 放在內容最後。
- 計畫圖片區、活動照片 SHALL 依原始比例顯示；消息列表的直式海報縮圖 SHALL 完整顯示不裁切。
- 亮點小標 SHALL 使用一般字型，不用等寬字與字距。
- 中文標題 SHALL 使用 `text-wrap: pretty`，避免平衡換行。
- 返回連結、聯絡信箱與電話、頁尾連結、媒體報導連結的可點擊範圍 SHALL 至少 44px 高。
- 文字 SHALL 不小於 13px。

#### Scenario: 手機看計畫單頁
- **WHEN** 訪客在 390px 手機開啟 ChaboGPT 計畫頁
- **THEN** 麵包屑只顯示「主頁 / 研究計畫與專案」，基本資料在影片前，「← 回到研究計畫」在頁面內容最後

### Requirement: Mobile member photo carousel
寬度 700px 以下時，成員頁照片輪播 SHALL 以 4:3 滿版顯示，左右按鈕 SHALL 移到照片下方與「01 / 05」放在一起，圓點與縮圖列隱藏；輪播 SHALL 支援左右滑動切換。

#### Scenario: 滑動切換照片
- **WHEN** 訪客在手機上向左滑成員頁的照片
- **THEN** 顯示下一張照片，編號變成「02 / 05」

### Requirement: Mobile professor profile
寬度 700px 以下時，指導教授頁 SHALL 把照片、姓名與職稱置中，聯絡資訊後 SHALL 只有一條分隔線、沒有多餘空白；教授電話 SHALL 是可點擊撥號的連結。「聯絡資訊」標題 SHALL 為 h3，計畫單頁的段落標題 SHALL 為 h2，標題層級不跳級；頁尾導覽的標籤 SHALL 與主要導覽不同（「頁尾導覽」）。

#### Scenario: 手機點教授電話
- **WHEN** 訪客在手機上點教授聯絡電話
- **THEN** 手機開啟撥號畫面並帶入 +886 2 3366 4516

### Requirement: Proportional mobile type scale
寬度 700px 以下時，全站字級 SHALL 改用一套以 390px 為基準、隨螢幕寬度等比縮放的字級（約 1.2 倍級距）：首頁主標約 30px、頁面標題約 26px、段落標題約 21px、小標約 18px、內文約 16px、說明文字約 14px、註記約 13px（最小 13px），在 360px 寬時同比例縮小。內文類段落（亮點說明、研究範疇、聯絡資訊）SHALL 使用內文字級，不得縮成說明文字。

#### Scenario: 390px 手機看研究方向
- **WHEN** 訪客在 390px 手機開啟研究方向頁
- **THEN** 頁面標題約 26px、方向標題約 21px、研究範疇說明約 16px，層級比例一致
