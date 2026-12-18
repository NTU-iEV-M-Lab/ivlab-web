---
title: 研究方向
description: 實驗室的五個研究方向：自動駕駛感知、定位與導航，車輛動態控制與線控底盤技術，異質多載具協同與無人機群控技術，無人飛行載具飛控與系統整合，以及 Physical AI 物理資訊人工智慧。
intro: 實驗室的研究分成五個方向，每個方向說明研究範疇，並列出代表性研究。臺中港自動駕駛跨運車、杜拜挑戰賽與校園送餐機器人等成果，請見首頁。
directions:
- id: perception-localization
  title: 自動駕駛感知、定位與導航
  scope: 研究自動駕駛系統如何在惡劣天候、GNSS 遮蔽或受干擾等條件下，仍能可靠地感知環境、確定自身位置並完成導航，涵蓋感知、定位、導航與完整性監測。
  topics:
  - 環境感知
  - 多感測器融合
  - 定位與建圖
  - GNSS／INS 整合
  - 慣性導航
  - 完整性監測
  - 導航與路徑規劃
  items:
  - title: 雨霧天候下的視覺感知
    desc: 以高效率 Vision Transformer 改善單眼相機在雨霧中的可視度。
    venue: Expert Systems with Applications, 2026
    media:
    - video: /videos/carla.mp4
      caption: CARLA 霧天模擬
  - title: 定位完整性監測
    desc: 以自監督時空網路與 Gated Transformer 做故障偵測與排除（FDE）。
    venue: IET Intelligent Transport Systems, 2026；CSME 2025
  - title: 光纖陀螺儀慣性導航與視覺融合
    desc: 自製三軸光纖陀螺儀結合視覺，GNSS 失效時仍能日夜定位。
    funding: 國科會計畫
    link:
      url: /projects/#fog-ins-multimodal-navigation
    media:
    - image: /images/research/fog-gyroscope.jpg
      caption: 實驗室自製的三軸光纖陀螺儀
    - image: /images/research/fog-mobile-robot.jpg
      caption: 搭載 FOG 與視覺的移動機器人
- id: vehicle-dynamics
  title: 車輛動態控制與線控底盤技術
  scope: 研究車輛在高動態與極限工況下的運動控制，以及線控底盤的建模與驗證，讓自動駕駛車輛同時具備追蹤精度與行駛穩定性。
  topics:
  - 車輛動力學建模
  - 模型預測控制
  - 路徑追蹤
  - 扭矩分配
  - 穩定性控制
  - 線控轉向
  - 模型在環驗證
  items:
  - title: 四輪驅動自駕車高動態路徑追蹤
    desc: 以動態權重 MPC 搭配滑移率限制的扭矩分配，平衡追蹤精度與穩定性。
    venue: IEEE Transactions on Control Systems Technology, 2026
    media:
    - video: /videos/carsim1.mp4
      caption: 高速軌跡跟蹤模擬（一）
    - video: /videos/carsim2.mp4
      caption: 高速軌跡跟蹤模擬（二）
  - title: 線控轉向系統建模
    desc: 建立含轉向機構非線性的線控轉向模型，以模型在環模擬驗證。
    venue: Journal of the Chinese Institute of Engineers, 2025
- id: multi-vehicle
  title: 異質多載具協同與無人機群控技術
  scope: 研究多台異質無人載具如何分配任務、規劃路徑並協同行動，以及在頻寬不足或連線間歇的環境中，如何維持指揮與任務接續。
  topics:
  - 任務分配
  - 多載具路徑規劃
  - 強化學習
  - 群集控制
  - 空地協同
  - 通訊受限下的網路控制
  - 語言模型任務指派
  - SIL／HIL 模擬
  items:
  - title: 異質多載具路徑規劃
    desc: 以序列建構式強化學習處理異質且動態變化的多載具路徑規劃。
    venue: IEEE/ASME AIM 2026
    media:
    - video: /videos/routing.mp4
      caption: 多載具動態路徑規劃
  - title: 無人機群集控制
    desc: 以 AI 將語音轉為各隊指令，訊號遮蔽時用中繼無人機恢復連線。
    partner: UC Berkeley
    media:
    - video: /videos/uav-swarm-search.mp4
      caption: 兩隊分區搜索並找到受困者（模擬）
    - video: /videos/uav-swarm-ai-commands.mp4
      caption: AI 把一句話轉成各隊伍的指令
    - video: /videos/uav-swarm-relay.mp4
      caption: 以中繼無人機恢復連線
- id: uav-systems
  title: 無人飛行載具飛控與系統整合
  scope: 研究無人飛行載具在外部擾動與模型不確定性下的飛行控制，並發展動力系統與整機層級的測試驗證方法，以提升性能與飛行安全。
  topics:
  - 飛行控制
  - 擾動觀測與抗風
  - 模型不確定性補償
  - 複合動力與能量管理
  - 硬體在迴路（HIL）
  - 整機地面測試
  - 振動分析
  items:
  - title: 四旋翼抗風阻與模型不確定性補償
    desc: 以風阻觀測器與神經網路觀測器補償風阻、質量與螺旋槳不匹配。
    media:
    - video: /videos/uav-wind-rejection.mp4
      caption: 強風測試
    - video: /videos/uav-wind-mass.mp4
      caption: 強風加質量不匹配
    - video: /videos/uav-wind-propeller.mp4
      caption: 強風加較小螺旋槳
  - title: 無人機複合動力系統 HIL
    desc: 建立複合動力模型與 HIL 測試流程，驗證能量管理與控制策略。
    funding: 研究計畫（執行中）
    link:
      url: /projects/#uav-hybrid-propulsion-hil
  - title: 大型無人直升機測試與驗證
    desc: 整合傳動量測、振動分析與 HIL，以地面測試與模擬飛行驗證整機安全。
    funding: 研究計畫（執行中）
    link:
      url: /projects/#large-unmanned-helicopter-testing
- id: physical-ai
  title: Physical AI 物理資訊人工智慧
  scope: 研究如何把物理定律嵌入機器學習模型，使其在資料有限時仍能給出符合物理的預測，並應用於材料與結構行為等工程問題。
  topics:
  - 物理資訊神經網路（PINN）
  - 物理一致性學習
  - 參數反推
  - 不確定性量化
  - 材料組成模型
  - 結構耐震評估
  items:
  - title: ChaboGPT：預測結構鋼材的耐震行為
    desc: 只用一次標準拉伸試驗，預測鋼材在地震反覆載重下的循環硬化。
    partner: 名古屋大學
    status: 論文審查中
    link:
      url: /projects/#pinn-cyclic-hardening
    media:
    - video: /videos/chabogpt-prediction.mp4
      caption: 由拉伸曲線預測七個循環硬化參數
    - video: /videos/chabogpt-seismic.mp4
      caption: 以預測參數模擬鋼構建築的地震反應
---
