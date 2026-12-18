# Spec Delta

## Purpose
定義實驗室活動與消息的內容結構，並讓網站依日期自動區分近期活動與過去活動，避免過期活動停留在首頁。

## ADDED Requirements

### Requirement: Event content model
每則活動 SHALL 是 `content/news/` 下的一個 page bundle，並至少包含標題、開始日期；結束日期、地點、海報、連結、受邀演講與主題為選填。

#### Scenario: 新增活動
- **WHEN** 維護者依 archetype 新增一則活動並填入日期
- **THEN** 活動出現在活動列表，不需要修改首頁或其他頁面

### Requirement: Upcoming and past classification
網站 SHALL 以建置當天日期判斷活動狀態：有效結束日（`endDate`，未填則為 `date`）不早於建置當天者為近期活動，其餘為過去活動。

#### Scenario: 活動結束
- **WHEN** 建置日期晚於活動結束日
- **THEN** 活動只出現在「過去活動」，且報名連結不再顯示

#### Scenario: 每日重建
- **WHEN** 沒有任何推送
- **THEN** 部署流程每日重建一次，使活動狀態在結束隔天更新

### Requirement: Event list page
`/news/` SHALL 先列出近期活動（依開始日由近到遠），再依年份列出過去活動（由新到舊）；沒有近期活動時 SHALL 顯示說明文字。

#### Scenario: 沒有近期活動
- **WHEN** 所有活動都已結束
- **THEN** 近期活動區顯示「目前沒有即將舉行的活動」，過去活動照常列出
