# Spec Delta

## MODIFIED Requirements

### Requirement: Representative papers and related projects
每個方向 SHALL 列出代表性論文，論文題目 SHALL 使用原始英文題目、不翻譯，並顯示年份與發表處；審查中的論文 SHALL 標示狀態而不顯示期刊；已接受但尚未刊出的論文 SHALL 顯示期刊名稱並標示已接受，年份在刊出前 MAY 省略。方向 MAY 列出相關計畫，有對應計畫頁的項目 SHALL 連到該語言研究計畫頁的對應計畫。

#### Scenario: 中文頁的論文題目
- **WHEN** 訪客在中文研究方向頁瀏覽代表性論文
- **THEN** 看到論文的原始英文題目、年份與發表處

#### Scenario: 已接受但尚未刊出的論文
- **WHEN** 訪客在研究方向頁瀏覽 Physical AI 的代表性論文
- **THEN** ChaboGPT 論文顯示期刊名稱並標示已接受，不再標示審查中

#### Scenario: 英文頁的計畫連結
- **WHEN** 訪客在英文研究方向頁點擊相關計畫
- **THEN** 前往英文研究計畫頁的對應計畫
