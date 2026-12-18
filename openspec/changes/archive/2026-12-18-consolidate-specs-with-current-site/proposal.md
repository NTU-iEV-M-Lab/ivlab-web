# Proposal

## Why

導入 OpenSpec 時，repo 的基準規格（#2）和其他工作階段放在專案共用資料夾的另一套規格（home-layout、news-events、projects-page、research-page，以及 #3、#4、#6 的 change 紀錄）是分開建立的，兩套內容重疊又互不一致，而且後者沒有進 repo。之後也陸續合併了 #3、#4、#6，基準規格已經落後。本 change 把兩套整併成以 repo 為準的一套，並讓規格符合目前 main 的網站。網站本身不變。

## What Changes

- 將共用資料夾已 archive 的 change 紀錄（redesign-home-research-projects-layout、home-highlight-external-links、research-page-list、project-detail-layout、redesign-news-events、sync-uvrdc-events、add-tokyo-exchange-2026）與它們產生的 home-layout、news-events、projects-page、research-page 規格納入 repo。
- page-content 移除與上述規格重複的首頁、研究方向頁、研究計畫與專案頁需求，只保留中英文同步、指導教授、成員與發表文章頁。
- site-structure：主要頁面改為七個，導覽加入「消息與活動／News & Events」。
- home-layout：首頁最新消息以列表列出最多三則近期活動（實驗室與中心），取代舊的「精選大卡」寫法；news-events 中重複的 Homepage news 移到 home-layout。
- projects-page：移除網站上已不存在的「全部／執行中／已完成」篩選與尚未合併的主持人欄位，改寫為目前的分組列表。
- assets-and-styling：影片封面、`layout.css`、首頁亮點的 YouTube 嵌入。
- deployment：每日自動重建。
- `openspec/config.yaml` 專案說明同步。

不在本次範圍：網站任何修改；尚未合併的 PR（#5、#7、#8）各自的 change。

## Capabilities

### New Capabilities
（無；home-layout、news-events、projects-page、research-page 隨歷史紀錄一併納入）

### Modified Capabilities
- `site-structure`: 主要頁面與導覽選單。
- `page-content`: 移除與頁面專屬規格重複的需求。
- `home-layout`: 首頁最新消息。
- `news-events`: 移除與 home-layout 重複的首頁需求。
- `projects-page`: 分組列表改寫、移除未上線的需求。
- `assets-and-styling`: 影片、樣式檔與嵌入影片。
- `deployment`: 每日自動重建。

## Impact

- 修改：`openspec/specs/`、`openspec/changes/archive/`、`openspec/config.yaml`。
- 網站輸出與 GitHub Actions 不受影響。
