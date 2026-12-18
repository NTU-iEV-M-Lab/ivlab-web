# motion-and-accessibility Specification

## Purpose

定義網站動畫的使用範圍，以及在減少動態效果、JavaScript 失敗或停用時仍能完整閱讀內容的要求。

## Requirements

### Requirement: 有節制的進場動畫
網站動畫 SHALL 只用於短暫的進場與捲動顯示（位移與透明度），每個元素只播放一次，且 MUST 不移動捲軸、不固定區塊、不切割文字。

#### Scenario: 捲動到區塊
- **WHEN** 訪客捲動到一個有動畫的區塊
- **THEN** 區塊以短暫動畫出現一次，之後維持靜止並保留原本的 hover 效果

### Requirement: 尊重減少動態效果
當訪客的系統設定為減少動態效果（`prefers-reduced-motion: reduce`）時，網站 SHALL 不載入動畫程式且不播放動畫；使用中切換此設定時 MUST 立即結束動畫。

#### Scenario: 減少動態效果
- **WHEN** 訪客已開啟減少動態效果並瀏覽網站
- **THEN** 所有內容直接顯示，沒有進場動畫

### Requirement: 沒有 JavaScript 仍可閱讀
動畫程式或全部 JavaScript 載入失敗或停用時，網站的文字、照片、名單、導覽選單與頁內目錄 SHALL 仍然完整可見可用。

#### Scenario: 停用 JavaScript
- **WHEN** 訪客停用 JavaScript 開啟成員頁
- **THEN** 成員名單、照片與導覽選單都能正常閱讀與使用

### Requirement: 響應式版面
所有主要頁面 SHALL 在 320px 到 1440px 的寬度下正常顯示，MUST 沒有水平捲動，手機版導覽選單可正常開合。

#### Scenario: 小螢幕
- **WHEN** 以 320px 寬度開啟任一主要頁面
- **THEN** 頁面沒有水平溢出，文字與圖片都能完整閱讀

### Requirement: 無障礙標示
網站 SHALL 提供跳至主要內容的連結，圖片 MUST 有替代文字，輪播與選單按鈕 MUST 有可讀的名稱，且可以用鍵盤操作。

#### Scenario: 鍵盤操作
- **WHEN** 訪客只用鍵盤瀏覽頁面
- **THEN** 可以跳至主要內容、操作選單與照片輪播
