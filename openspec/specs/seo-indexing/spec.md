# seo-indexing Specification

## Purpose

定義網站給搜尋引擎的設定（canonical、description、robots、sitemap、hreflang），以及發布前必須通過的自動檢查，確保正式網站可被正確收錄、預覽版本不被收錄。

## Requirements

### Requirement: 每頁唯一的標題與描述
每個主要頁面 SHALL 有非空的 `<title>` 與一個 meta description；各頁的 description MUST 互不重複，中文頁面的 description MUST 使用中文，且不得沿用通用的系所描述文字。

#### Scenario: 描述重複
- **WHEN** 兩個主要頁面使用相同的 description
- **THEN** `scripts/check_seo.py` 檢查失敗，網站不會發布

### Requirement: Canonical 與 Open Graph
每個主要頁面 SHALL 輸出一個指向自身正式網址的 canonical，Open Graph 標題 MUST 包含於頁面標題中，內頁不得沿用首頁的 Open Graph 標題，Open Graph 描述 MUST 與 meta description 相同。

#### Scenario: 檢查 canonical
- **WHEN** 檢查 `/ivlab-web/en/member/` 的輸出
- **THEN** 該頁只有一個 canonical，值為 `https://ntu-iev-m-lab.github.io/ivlab-web/en/member/`

### Requirement: 正式與預覽環境的收錄設定
正式（production）建置的主要頁面 SHALL 允許搜尋引擎收錄；開發（development）建置的頁面 MUST 標示 `noindex, nofollow`。

#### Scenario: 預覽版不被收錄
- **WHEN** 以 development 環境建置網站
- **THEN** 每個主要頁面都輸出 `noindex, nofollow`

#### Scenario: 正式版可被收錄
- **WHEN** 以 production 環境建置網站
- **THEN** 每個主要頁面都有明確的 robots 設定，且不包含 noindex、nofollow 或 none

### Requirement: 雙語 Sitemap 與 hreflang
正式網站 SHALL 提供 sitemap index，指向中文與英文兩份 sitemap；每個主要頁面 MUST 列在 sitemap 中，並有互相對應的 `zh-tw` 與 `en` hreflang。

#### Scenario: hreflang 互相對應
- **WHEN** 檢查 sitemap 中的中文成員頁
- **THEN** 它的 hreflang 指向中文與英文成員頁，英文成員頁也指回同一組網址

### Requirement: 排除不公開或空白頁面
標示 private、noindex、sitemap 停用的頁面、空白的分類／標籤頁及 404 頁 SHALL 不列入 sitemap，且 MUST 標示不收錄。

#### Scenario: 空白分類頁
- **WHEN** 網站沒有任何分類或標籤內容
- **THEN** `/categories/`、`/tags/` 及其英文版不在 sitemap 中，且頁面標示 `noindex, nofollow`

### Requirement: 發布前自動檢查
部署流程 SHALL 在上傳網站之前，分別以 development 與 production 模式執行 `scripts/check_seo.py`；任一檢查失敗 MUST 停止發布。

#### Scenario: 檢查失敗
- **WHEN** 任一 SEO 檢查不通過
- **THEN** GitHub Actions 建置失敗，正式網站維持前一個版本
