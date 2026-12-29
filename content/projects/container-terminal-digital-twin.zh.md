---
title: 貨櫃場站載具智動化與自主化之數位雙生跨平台協同研發計畫
titleParts:
- '貨櫃場站載具'
- '智動化與自主化之'
- '數位雙生跨平台'
- '協同研發計畫'
subtitle: 臺中港自動駕駛跨運車
status: completed
category: nstc
partner: 辰熙精密
weight: 5
video: vw9U3gArGp8
videoTitle: 臺中港自動駕駛跨運車
links:
- label: 臺大工學院報導：攜手 UBC 深化智慧港埠與數位雙生研發
  url: https://www.eng.ntu.edu.tw/TC/news_in.aspx?chk=f301fdc3-12d7-4c5f-827d-8a2c80bbf612&cid=81&id=6517&mid=9
direction: perception-localization
work:
- 感知：六台 RGB-D 相機辨識人員、車輛與貨櫃，估測與車身外緣的淨距，並將預估輪跡疊加於鳥瞰環景
- 定位：以 FAST-LIO2 融合 3D 光達與 IMU，配準場區固定地圖，持續提供車體位置與朝向
- 規劃：依車身外廓、轉彎半徑與禁行區規劃前進及倒車路徑，到點時兼顧位置與航向
- 控制：四輪轉向跨運車的曲率式側向控制，搭配相位超前與前饋補償電液轉向延遲，以及縱向車速 PI 控制
- 功能安全：依 ISO 3691-4 與 ISO 34503 定義作業設計域，進行 HARA 與 HAZOP 危害分析
- 數位雙生：線控改裝、遠端操控、人機切換、Isaac Sim 場區模擬與營運管制中心（OCC）
outcomes:
- 完成跨運車拆裝研究、系統需求定義與控制及遠端操控架構
- 由 22 項危害歸納出 8 項安全目標與 28 項功能安全需求，作為子系統設計與驗證依據
- 以 GX10 主機時鐘同步光達、六台相機與 IMU，影像與點雲時間差由 35.6 ms 縮至 2.2 ms
- 光達與慣性融合定位在場區多處直行比對，位移差約 10 cm 以內
- 轉向補償使正弦轉向的等效落後時間由 1.57 s 縮短至 0.54 s；六段實車循跡的橫向、航向與車速均方根誤差為 5.0 cm、1.12° 與 0.567 km/h
- 在辰熙場區完成無動態障礙物的實車自駕：沿規劃路徑前進、轉彎、停車及倒車，並以指定朝向抵達目標
- 低速行駛耗能預測模型兩趟誤差在 ±1.3% 以內；Isaac Sim 場區模擬地面高度與光達量測平均相差約 3.14 cm
- 自建 LabelVault 港區影像標註工具，以 SAM 3 產生初始遮罩
- 與加拿大英屬哥倫比亞大學（UBC）交流，推動數位雙生與場域驗證的國際合作
image: images/projects/container-terminal-digital-twin/six-camera-bev.jpg
thumb: images/projects/container-terminal-digital-twin/thumb.jpg
highlights:
- value: 5.0 cm
  label: 六段實車循跡（共約 684 m）的橫向均方根誤差
- value: "< 10 cm"
  label: 兩個導航案例到點位置差 9.8 與 7.8 cm，航向差約 1°
- value: 684 m
  label: 六個連續自駕區段，累計 26.8 分鐘
- value: 28 項
  label: 由 22 項危害歸納出 8 項安全目標，再細分為功能安全需求
gallery:
- src: images/projects/container-terminal-digital-twin/site-overview.jpg
  caption: 辰熙場區作業範圍：共用作業區、暫放區、出站及停放區與最終放置區
  wide: true
- src: images/projects/container-terminal-digital-twin/pointcloud-map.jpg
  caption: 以多趟光達資料建立的場區固定地圖（0.2 m 降採樣），色彩表示高度
- src: images/projects/container-terminal-digital-twin/autonomous-runs.jpg
  caption: 六個連續自駕區段的車心軌跡，涵蓋南側道路、東側轉角與北側道路
  contain: true
- src: images/projects/container-terminal-digital-twin/isaac-sim-model.jpg
  caption: 在 Isaac Sim 重建的辰熙場區模型全景
  contain: true
- src: images/projects/container-terminal-digital-twin/isaac-sim-compare.jpg
  caption: '東側設備區的實拍（左）與同視角模擬畫面（右）'
  wide: true
build:
  render: always
  list: always
---
國科會前瞻技術產學合作計畫。國立臺灣大學與辰熙精密合作成立「建築與港口自動化載具研發子中心」，以臺中港為驗證場域，讓貨櫃場站跨運車與拖車無人駕駛，完成貨櫃的水平運輸。計畫中的感知、規劃、控制與數位雙生系統皆由本實驗室研發與整合。

<!--more-->

## 作業情境與難點

在辰熙場區，AGV 把貨櫃送到出站區，再由跨運車依調度運往暫放區或最終放置區。跨運車前後輪都能轉向，轉彎時車尾會向外掃過，即使車心沿規劃路徑行駛，車角仍可能碰到路旁的貨櫃；門架、駕駛艙與吊運中的貨櫃也會遮住車旁地面。因此系統必須同時處理精準定位、全周感知、整車掃掠範圍與電液轉向的延遲。

## 安全設計

整機以 ISO 3691-4 為安全設計依據，並參考 ISO 34503 界定作業設計域。團隊針對行駛、吊運貨櫃與人員接管等情境進行危害分析（HARA、HAZOP），從 22 項危害歸納出 8 項安全目標，再細分為 28 項功能安全需求。例如：任何時刻只允許一個控制來源生效；與行控中心通訊中斷超過時限時，車端主動減速停車；緊急停止後禁止自動復歸，須經授權人員確認且自檢通過才可恢復作業。行控中心負責派車、協調路權與監看，車端的獨立安全監控則可在偵測到危險時自行煞停。

## 自動駕駛系統

- **硬體與時間同步**：六台 RGB-D 深度相機、一台 32 線光達與慣性導航裝置接到車載運算主機。以主機時鐘為基準對齊所有感測器後，影像與點雲的時間差由 35.6 ms 縮到 2.2 ms。
- **定位**：以 FAST-LIO2 融合光達與 IMU 估計連續運動，再配準到多趟行駛資料建立的場區固定地圖。場區多處直行比對的位移差約在 10 cm 以內。
- **感知**：六路影像辨識人員、車輛與貨櫃，結合深度估測與車身外緣的淨距，並把預估輪跡疊加在鳥瞰環景上。影像標註使用自建的 LabelVault 工具。
- **導航**：依車身外廓、轉彎半徑與禁行區規劃前進及倒車路徑，檢查車頭與車尾掃過的範圍，到點時同時滿足位置與航向。
- **控制**：側向以曲率控制搭配四輪轉向幾何，用相位超前與前饋補償電液轉向延遲，正弦轉向的等效落後時間由 1.57 s 縮短到 0.54 s；縱向以查表加 PI 回授控制車速。
- **耗能與模擬**：低速行駛耗能預測模型兩趟誤差在 ±1.3% 以內；另在 Isaac Sim 重建場區，模擬地面高度與光達量測平均相差約 3.14 cm。

## 實車驗證

在無動態障礙物的條件下，跨運車完成六個連續自駕區段，累計 26.8 分鐘、約 684 公尺，橫向、航向與車速的均方根誤差為 5.0 cm、1.12° 與 0.567 km/h。兩個導航案例的到點位置差為 9.8 與 7.8 cm，航向差為 1.1° 與 0.8°。跨運車能沿規劃路徑前進、轉彎、停車及倒車，並以指定朝向抵達目標。

## 下一步

下一階段將在行人穿越車道、其他車輛切入路線等情境下，以實車驗證避障、降速與緊急停止機制，並依 28 項功能安全需求逐項核對測試情境與判定條件。
