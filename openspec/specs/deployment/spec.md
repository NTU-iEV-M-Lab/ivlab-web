# deployment Specification

## Purpose

定義網站從撰寫規格、修改、私人預覽、維護者確認到 GitHub Pages 正式發布的流程，確保每次更新都經過維護者確認後才上線。

## Requirements

### Requirement: 以分支與 PR 修改
所有網站修改 SHALL 在 main 以外的分支進行並開 Pull Request；MUST 不直接推送到 main。

#### Scenario: 一般更新
- **WHEN** 需要修改網站內容或版面
- **THEN** 修改在新分支提交，並開 PR 到 main

### Requirement: 先寫規格再實作
每次會改變網站行為或內容結構的修改 SHALL 先建立 OpenSpec change（proposal、spec delta、tasks），實作完成並合併後 MUST archive 該 change，讓 `openspec/specs/` 反映最新狀態。

#### Scenario: 新增頁面區塊
- **WHEN** 維護者要在研究計畫頁新增一個分類
- **THEN** 先建立 change 描述新增的需求，再修改內容檔，完成後 archive

### Requirement: 合併前私人預覽
修改後的頁面 SHALL 先建置並發布成只有維護者看得到的私人預覽；維護者明確確認預覽沒問題之前，PR MUST 不合併。

#### Scenario: 維護者尚未確認
- **WHEN** PR 已開好但維護者還沒確認預覽
- **THEN** PR 維持開啟，不合併

### Requirement: 自動發布到 GitHub Pages
推送到 main 後，GitHub Actions SHALL 以 Hugo Extended 0.128.0 建置網站，通過 SEO 檢查後發布到 GitHub Pages；建置輸出（`public/`、`resources/`）MUST 不提交到版本控制。

#### Scenario: 合併 PR
- **WHEN** PR 合併到 main
- **THEN** GitHub Actions 自動建置、檢查並更新 `https://ntu-iev-m-lab.github.io/ivlab-web/`

### Requirement: 每日自動重建
GitHub Actions SHALL 每天臺灣時間 00:10 自動重建並發布網站，讓已結束的活動移到過去活動、報名連結自動隱藏，並重新讀取中心活動清單，不需要人工修改。

#### Scenario: 活動隔天
- **WHEN** 一場活動在前一天結束
- **THEN** 當天凌晨的自動重建後，正式網站將它列在過去活動
