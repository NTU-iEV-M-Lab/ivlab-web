# Design

## 日期判斷

Hugo 是靜態網站，「今天」以建置時間 `now` 為準。活動的有效結束日為 `endDate`，未填時用 `date`。結束日早於建置當天者視為過去活動。為了不依賴有人推送，部署流程加入每日 `schedule`（台灣時間 00:10，UTC 16:10）重建。

## 內容模型

活動：`content/news/<slug>/index.zh.md`、`index.en.md`（page bundle，海報與 PDF 放在同一資料夾）。
Front matter：`title`、`date`（開始日）、`endDate`、`location`、`registrationDeadline`、`eventType`、`poster`、`summary`、`links`（`label`、`url`、`kind: register|document|external`）、`keynote`（`speaker`、`affiliation`、`time`、`talk`）、`topics`。報名類連結在活動結束後自動隱藏。

計畫：`content/projects/<slug>.zh.md`、`.en.md`。Front matter：`title`、`status: ongoing|completed`、`category: nstc|other|international|industry`、`partner`、`weight`、`featured`。內文為計畫概述。計畫不輸出獨立頁面（`build.render: never`），只在列表頁呈現。

研究主題：在 `content/research/_index.*.md` 的 front matter 以 `themes` 陣列描述（`id`、`title`、`summary`、`items`、`media`），版型依陣列輸出。

## 樣式

不改動 `custom.css`。新增 `static/css/layout.css`，只使用既有變數（`--night`、`--canvas`、`--line`、`--warm`、`--type-*`），讓新版面與現有風格一致。
