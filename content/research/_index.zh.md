---
title: 研究方向
description: 實驗室的五個研究方向：自動駕駛感知與定位技術、車輛動態控制與線控底盤技術、異質多載具協同與無人機群控技術、無人飛行載具飛控與系統整合，以及 Physical AI 物理資訊人工智慧。
showMedia: false
intro: 實驗室的研究分成五個方向，每個方向下列出目前的計畫與論文主線。臺中港自動駕駛跨運車、杜拜挑戰賽與校園送餐機器人等成果，請見首頁。
directions:
- id: perception-localization
  title: 自動駕駛感知與定位技術
  summary: 研發全天候環境感知與高完整性定位技術，使自動駕駛系統在惡劣天候與 GNSS 訊號失效條件下，仍維持可靠的感知與定位能力。
  projects:
  - title: 雨霧天候下的視覺感知
    venue: Expert Systems with Applications 2026
    summary: 以高效率的 Vision Transformer 改善單眼相機在雨天加霧氣時的可視度，提升自駕系統的感知能力。
    media:
    - video: /videos/carla.mp4
      caption: CARLA 霧天模擬
  - title: 定位完整性監測
    venue: IET Intelligent Transport Systems 2026、CSME 2025
    summary: 以自監督時空深度網路與 Gated Transformer 做故障偵測與排除（FDE），提升車道維持情境下定位系統的安全完整性。
  - title: 高性能光纖陀螺儀慣性導航
    venue: 國科會計畫
    summary: GNSS 可能因遮蔽、干擾或欺騙而失效。實驗室自製三軸光纖陀螺儀，漂移低於一般 MEMS 陀螺儀，結合視覺裝在移動機器人上，日夜都能在沒有 GPS 的情況下精準定位。
    link:
      label: 看計畫
      url: /projects/#fog-ins-multimodal-navigation
    media:
    - image: /images/research/fog-gyroscope.jpg
      caption: 實驗室自製的三軸光纖陀螺儀
    - image: /images/research/fog-mobile-robot.jpg
      caption: 搭載 FOG 與視覺的移動機器人
- id: vehicle-dynamics
  title: 車輛動態控制與線控底盤技術
  summary: 建立線控轉向等線控底盤系統模型，發展高動態路徑追蹤與扭矩分配控制，兼顧追蹤精度與車輛穩定性。
  projects:
  - title: 四輪驅動自駕車高動態路徑跟蹤
    venue: IEEE Transactions on Control Systems Technology 2026
    summary: 以動態權重的模型預測控制（MPC）搭配滑移率限制的扭矩分配，在高動態路徑跟蹤中平衡追蹤精度與車輛穩定性。
    media:
    - video: /videos/carsim1.mp4
      caption: 高速軌跡跟蹤模擬（一）
    - video: /videos/carsim2.mp4
      caption: 高速軌跡跟蹤模擬（二）
  - title: 線控轉向系統建模
    venue: Journal of the Chinese Institute of Engineers 2025
    summary: 建立考慮轉向機構非線性的線控轉向模型，並以模型在環（MIL）模擬驗證。
- id: multi-vehicle
  title: 異質多載具協同與無人機群控技術
  summary: 發展異質無人載具之任務分配、路徑規劃與群集控制技術，並研究通訊受限環境下的協同作業與任務接續。
  projects:
  - title: 異質多載具路徑規劃
    venue: IEEE/ASME AIM 2026
    summary: 以序列建構式強化學習，處理異質且動態變化的多載具路徑規劃問題。
    media:
    - video: /videos/routing.mp4
      caption: 多載具動態路徑規劃
  - title: 無人機群集控制
    venue: 與 UC Berkeley 合作
    summary: 一句話就能指揮整個無人機隊伍，即使無線電訊號微弱也能完成任務。AI 把語音轉成各隊伍的指令，LoRa 與 Wi-Fi 鏈路在地形遮蔽時以中繼無人機恢復連線。
    media:
    - video: /videos/uav-swarm-search.mp4
      caption: 兩隊分區搜索並找到受困者（模擬）
    - video: /videos/uav-swarm-ai-commands.mp4
      caption: AI 把一句話轉成各隊伍的指令
    - video: /videos/uav-swarm-relay.mp4
      caption: 以中繼無人機恢復連線
  - title: SAVLink 異質無人載具群控
    venue: 研究願景
    summary: 將 SDN 無人機群控研究擴展到空地異質載具，結合大型語言模型與任務語意通訊，探討任務如何在頻寬不足或連線間歇時接續執行。
    media:
    - youtube: UeHP9SrSc1M
      caption: SAVLink 研究願景影片
- id: uav-systems
  title: 無人飛行載具飛控與系統整合
  summary: 涵蓋飛行控制、抗擾動與模型不確定性補償、複合動力系統及整機測試驗證，提升無人飛行載具之性能與飛行安全。
  projects:
  - title: 四旋翼抗風阻與模型不確定性補償
    summary: 以風阻觀測器抵銷風阻、補償質量與螺旋槳不匹配，並用神經網路觀測器修正姿態動態誤差。室內風速最高 9.4 m/s 的測試中，四種情境的追蹤誤差都降低。
    media:
    - video: /videos/uav-wind-rejection.mp4
      caption: 強風測試
    - video: /videos/uav-wind-mass.mp4
      caption: 強風加質量不匹配
    - video: /videos/uav-wind-propeller.mp4
      caption: 強風加較小螺旋槳
  - title: 無人機複合動力系統 HIL
    summary: 建立複合動力系統的架構與數學模型，並建置硬體在迴路（HIL）測試流程，驗證能量管理與控制策略。
    link:
      label: 看計畫
      url: /projects/#uav-hybrid-propulsion-hil
  - title: 大型無人直升機測試與驗證
    summary: 整合動力傳動量測、振動分析、飛行控制與 HIL，以地面運轉測試與模擬飛行驗證整機性能與安全，降低實際試飛風險。
    link:
      label: 看計畫
      url: /projects/#large-unmanned-helicopter-testing
- id: physical-ai
  title: Physical AI 物理資訊人工智慧
  summary: 結合物理定律與機器學習，發展物理資訊神經網路等方法，應用於結構與材料行為預測等工程問題。
  projects:
  - title: ChaboGPT：預測結構鋼材的耐震行為
    venue: 與名古屋大學合作
    summary: 只用一次標準拉伸試驗，就能預測結構鋼材在地震反覆載重下的循環硬化行為，並用於評估鋼梁的耐震性能。合著論文審查中。
    link:
      label: 看計畫
      url: /projects/#pinn-cyclic-hardening
    media:
    - video: /videos/chabogpt-prediction.mp4
      caption: 由拉伸曲線預測七個循環硬化參數
    - video: /videos/chabogpt-seismic.mp4
      caption: 以預測參數模擬鋼構建築的地震反應
---
