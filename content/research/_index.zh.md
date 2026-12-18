---
title: 研究方向
description: 實驗室進行中的研究：臺中港自主貨櫃運輸、SAVLink 異質無人載具群控、無人機抗風與群集控制、光纖陀螺儀導航，以及 Physical AI 結構工程。
intro: 這裡是實驗室目前進行中的研究：港區自主運輸、異質無人載具群控、無人機控制、無 GPS 導航，以及把 AI 用在結構工程。過去在杜拜挑戰賽與校園送餐機器人的成果，請見首頁。
themes:
- id: port-autonomy
  title: 港區自主貨櫃運輸
  summary: 在臺中港發展無人駕駛跨運車與場站拖車，讓貨櫃水平運輸自主化，並與加拿大英屬哥倫比亞大學（UBC）合作。
  items:
  - 感知：環景物件偵測與測距
  - 規劃：鳥瞰圖（BEV）融合與運動規劃
  - 控制：圖資定位與路徑追蹤
  - 數位雙生、遠端操控與營運管制中心（OCC）
  link:
    label: 看臺中港計畫
    url: /projects/#container-terminal-digital-twin
  media:
  - video: /videos/port-perception.mp4
    caption: 跨運車環景感知（左）、鳥瞰圖融合（中）與圖資定位（右）
    wide: true
- id: heterogeneous-coordination
  title: 異質無人載具群控（SAVLink）
  summary: 讓無人機與自主移動機器人在通訊受限的環境下，依共同任務自主分工。結合大型語言模型、任務語意通訊與分層群控，從軟體模擬、硬體在環逐步走向實體驗證，應用於搜救、災害勘查與自主巡檢。
  items:
  - 大型語言模型解讀任務意圖，轉成各載具的指令
  - SAVLink 任務語意通訊協定，節省頻寬並提升抗干擾能力
  - 分層群控：機隊任務分配與各載具自主導航
  - 雙鏈路通訊管理與移動中繼
  - 軟體在環（SIL）與硬體在環（HIL）模擬驗證
  - CARLA + SUMO 聯合模擬與多載具路徑規劃
  link:
    label: 看 SAVLink 計畫
    url: /projects/#savlink
  media:
  - video: /videos/routing.mp4
    caption: 多載具動態路徑規劃
  - video: /videos/carla.mp4
    caption: CARLA 與 SUMO 車流模擬
- id: uav-systems
  title: 無人機控制與群集
  summary: 讓四旋翼在強風與模型誤差下仍能精準追蹤軌跡，並以一句話指揮整個無人機隊伍，即使無線電訊號微弱也能完成任務。群集控制與美國加州大學柏克萊分校合作。
  items:
  - 風阻觀測器：估測風力並抵銷風阻
  - 模型不確定性補償：處理質量與螺旋槳不匹配
  - 神經網路觀測器修正姿態動態誤差，室內 9.4 m/s 風場測試誤差全面降低
  - AI 任務指令：把一句語音轉成各隊伍的指令
  - LoRa 與 Wi-Fi 通訊，地形遮蔽時以中繼無人機恢復連線
  - 油電混合推進與硬體在環（HIL）測試
  media:
  - video: /videos/uav-wind-rejection.mp4
    caption: 四旋翼室內強風抗擾測試
  - video: /videos/uav-swarm-search.mp4
    caption: 兩隊無人機分區搜救（模擬）
- id: navigation
  title: 定位與慣性導航
  summary: GNSS 可能因遮蔽、干擾或欺騙而失效。我們自製三軸光纖陀螺儀（FOG），結合視覺在無 GPS 的環境下仍能精準定位。
  items:
  - 實驗室自製三軸光纖陀螺儀，漂移低於一般 MEMS 陀螺儀
  - FOG 與視覺融合，日夜皆可在無 GPS 下定位
  - GNSS/INS 整合定位與完整性監測（Fault Detection and Exclusion）
  - 抗干擾與備援定位機制
  link:
    label: 看光纖陀螺儀計畫
    url: /projects/#fog-ins-multimodal-navigation
  media:
  - image: /images/research/fog-gyroscope.jpg
    caption: 實驗室自製的三軸光纖陀螺儀
  - image: /images/research/fog-mobile-robot.jpg
    caption: 搭載 FOG 與視覺的移動機器人
- id: physical-ai
  title: Physical AI 與結構工程
  summary: 把實驗室的物理資訊神經網路用在土木工程：只用一次標準拉伸試驗，就能預測結構鋼材在地震反覆載重下的行為。
  items:
  - ChaboGPT：由單調拉伸試驗預測鋼材循環硬化參數
  - 評估鋼梁在地震型反覆載重下的耐震性能
  - 與日本名古屋大學共同開發，合著論文審查中
  link:
    label: 看 ChaboGPT 計畫
    url: /projects/#pinn-cyclic-hardening
  media:
  - image: /images/research/chabogpt-physical-ai.jpg
    caption: ChaboGPT 由單調拉伸曲線預測七個循環硬化參數
  - video: /videos/chabogpt-seismic.mp4
    caption: 以預測參數模擬鋼構建築的地震反應
---
