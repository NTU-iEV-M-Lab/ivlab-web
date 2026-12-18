## ADDED Requirements

### Requirement: Event photos
活動 SHALL 可選填 `photos`，每張照片含圖片路徑、替代文字與說明。有照片的活動頁 SHALL 以橫式版面顯示照片與說明；活動沒有海報時，活動卡片 SHALL 以第一張照片作為縮圖。

#### Scenario: 活動只有合照
- **WHEN** 活動填了 `photos` 但沒有 `poster`
- **THEN** 活動頁顯示每張合照及說明，活動列表的卡片以第一張合照作縮圖

### Requirement: Event detail layout
活動單頁 SHALL 先顯示活動類型、狀態、日期與地點，再顯示照片；內文在左，右側欄列出海報、日期、地點、主題與連結。窄螢幕時改為單欄。

#### Scenario: 開啟活動頁
- **WHEN** 訪客開啟一則活動
- **THEN** 頁面不重複顯示標題，照片並排等高，日期與地點同時出現在資訊列與側欄

### Requirement: Event card dialog
消息與活動頁的活動卡片（實驗室與中心活動）SHALL 在點擊時開啟視窗，顯示日期、類型、標題、地點與摘要；實驗室活動附「查看完整內容」連到活動頁，中心活動附連到中心網站的連結。沒有 JavaScript 或以新分頁開啟時，卡片照常連結。

#### Scenario: 點中心活動卡片
- **WHEN** 訪客點一張 UVRDC 活動卡片
- **THEN** 頁面跳出視窗顯示該活動的摘要與地點，按關閉、Esc 或點背景即關閉，焦點回到卡片
