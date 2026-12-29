# Spec Delta

## ADDED Requirements

### Requirement: 著作引用格式一致
發表文章頁的所有英文著作 SHALL 使用同一種引用格式，依序為作者（姓在前、名縮寫）、括號內年份、題目與發表處；中文著作 SHALL 依相同順序並使用全形標點。已接受尚未刊出的論文 SHALL 在年份處標示 in press。

#### Scenario: 比對不同類別的著作
- **WHEN** 訪客瀏覽期刊論文、會議論文與技術報告
- **THEN** 各類英文著作都以作者、年份、題目、發表處的順序呈現

#### Scenario: 尚未刊出的論文
- **WHEN** 訪客瀏覽已接受但尚未刊出的論文
- **THEN** 年份處顯示 in press
