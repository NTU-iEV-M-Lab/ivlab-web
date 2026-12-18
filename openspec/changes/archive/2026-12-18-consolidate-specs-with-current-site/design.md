# Design

## Context

規格以 repo 為準。共用資料夾的規格依 main（fe2702e）的 layouts、content 與 data 逐條核對後納入；與網站不符或尚未合併的需求移除或改寫。

## Decisions

- **頁面專屬規格各自獨立**：首頁、研究方向、研究計畫、消息與活動使用 home-layout、research-page、projects-page、news-events；page-content 只保留其他頁面。這也讓進行中的 change（例如研究計畫獨立頁、手機版版面）可以直接套用。
- **projects-page 分組列表改名**：舊的「Grouped and filterable list」描述的篩選功能已不在網站上，改為「Grouped project list」。尚未合併的 add-project-detail-pages 需改為修改此需求，並自行新增主持人欄位的需求。
- **共用資料夾同步**：完成後把 repo 的 `openspec/` 複製回共用資料夾，保留其中進行中的 change。

## Risks / Trade-offs

- 進行中的 change 若引用了被改名或移除的需求，需要在各自的 PR 裡調整。
