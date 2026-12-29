# Spec Delta

## ADDED Requirements

### Requirement: 計畫獨立頁標題排版
計畫獨立頁的頁首 SHALL 把麵包屑放在標題上方，標題使用整列寬度，放得下時 MUST 不分行。設定標題詞組的計畫，標題放不下時 SHALL 只在詞組之間換行，不從詞語中間斷開。

#### Scenario: 桌機寬度
- **WHEN** 訪客以 1024px 以上寬度開啟中文 ChaboGPT 計畫頁
- **THEN** 計畫名稱顯示為一行

#### Scenario: 手機寬度
- **WHEN** 訪客以 390px 寬度開啟中文 ChaboGPT 計畫頁
- **THEN** 計畫名稱在「之」後換行，「材料」不被拆開
