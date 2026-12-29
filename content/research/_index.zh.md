---
title: 研究方向
description: 實驗室的五個研究方向：先進自動駕駛技術、車輛動態控制與線控底盤技術、異質多載具協同與無人機群控技術、無人飛行載具飛控與系統整合，以及 Physical AI 物理資訊人工智慧。
intro: 實驗室的研究分成五個方向，每個方向說明研究範疇，並列出代表性論文與相關計畫。臺中港自動駕駛跨運車、杜拜挑戰賽與校園送餐機器人等成果，請見首頁。
directions:
- id: perception-localization
  title: 先進自動駕駛技術
  short: 自動駕駛
  scope: 研究先進自動駕駛系統的核心技術，涵蓋環境感知與場景理解、高精度定位與導航、決策與路徑規劃，以及安全完整性與功能安全，目標是讓自動駕駛車輛在複雜交通、惡劣天候與 GNSS 受限環境中都能安全可靠地運行。
  topics:
  - 環境感知與場景理解
  - 多感測器融合
  - 高精度定位與建圖
  - GNSS／INS 整合導航
  - 決策與路徑規劃
  - 定位完整性與故障偵測
  - 功能安全與風險評估
  - 模擬與實車驗證
  papers:
  - title: 'Improved Visibility for Monocular Camera-based Perception in Autonomous Driving Systems under Rain with Fog: An Efficient Vision Transformer Approach'
    venue: Expert Systems with Applications
    year: 2026
  - title: Enhancing Safety-Integrity of Localization Systems in Lane-Keeping Scenarios Using a Self-Supervised Spatial Temporal Deep Network
    venue: IET Intelligent Transport Systems
    year: 2026
  - title: 'Emulating Human Situation Awareness in Autonomous Driving: a Novel Risk-Guided Bi-Level Pruning Framework for Region-Adaptive Perception'
    venue: CSME
    year: 2025
  - title: Enhancing Localization Integrity in Autonomous Driving via Gated Transformer–Based Fault Detection and Exclusion
    venue: CSME
    year: 2025
  - title: Lane Semantic Segmentation with Weighted Loss for Robustness in Complex Scenes
    venue: CSME
    year: 2025
  - title: High-Performance Fiber Optic Gyroscope for Inertial Navigation Systems
    venue: CSME
    year: 2025
  - title: Fusion of Laser/Map Data with GNSS/DR for Precision Ground Vehicle Navigation in GNSS-denied Environments
    venue: International Conference on Positioning Technology
    year: 2012
  - title: Map-Aided GPS/INS Localization Using a Low-Order Constrained Unscented Kalman Filter
    venue: IEEE Conference on Decision and Control
    year: 2009
  projects:
  - title: 結合光纖陀螺儀慣性導航及多模態AI視覺感知技術之無人載具自主定位導航系統（國科會）
    url: /projects/#fog-ins-multimodal-navigation
- id: vehicle-dynamics
  title: 車輛動態控制與線控底盤技術
  short: 線控底盤
  scope: 研究車輛在高動態與極限工況下的運動控制，以及線控底盤的建模與驗證，讓自動駕駛車輛同時具備追蹤精度與行駛穩定性。
  topics:
  - 車輛動力學建模
  - 模型預測控制
  - 路徑追蹤
  - 扭矩分配
  - 穩定性控制
  - 線控轉向
  - 模型在環驗證
  papers:
  - title: Balancing Tracking and Stability in High-Dynamic Path-Following of 4WD Autonomous Vehicles via MPC With Dynamic Weighting and Slip-Ratio-Constrained Torque Allocation
    venue: IEEE Transactions on Control Systems Technology
    year: 2026
  - title: Modeling of steer-by-wire control systems taking into account of nonlinearities in steering mechanism and model-in-the-loop simulation studies
    venue: Journal of the Chinese Institute of Engineers
    year: 2025
  - title: Real-time, energy-efficient traction allocation strategy for the compound electric propulsion system
    venue: IEEE/ASME Transactions on Mechatronics
    year: 2017
  - title: Digital map as a virtual sensor – dynamic road curve reconstruction for a curve speed assistant
    venue: Vehicle System Dynamics
    year: 2008
- id: multi-vehicle
  title: 異質多載具協同與無人機群控技術
  short: 多載具協同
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
  papers:
  - title: A Sequential Constructive Reinforcement Learning Approach to Heterogeneous and Dynamic Multi-Vehicle Routing
    venue: IEEE/ASME AIM
    year: 2026
  - title: Deep Reinforcement Learning-Based Efficient Multi-Agent End-to-End Path Planning for Heterogeneous Platoons
    venue: CSME
    year: 2025
  projects:
  - title: SDN 驅動之無人機群體控制：SIL／HIL 模擬平台（國科會）
    url: /projects/#sdn-uav-swarm-sil-hil
- id: uav-systems
  title: 無人飛行載具飛控與系統整合
  short: 無人飛行載具
  scope: 研究無人飛行載具在外部擾動與模型不確定性下的飛行控制，並發展動力系統與整機層級的測試驗證方法，以提升性能與飛行安全。
  topics:
  - 飛行控制
  - 擾動觀測與抗風
  - 模型不確定性補償
  - 複合動力與能量管理
  - 硬體在迴路（HIL）
  - 整機地面測試
  - 振動分析
  papers:
  - title: Development and Design of a Co-path Electro-optical Carrier for UAVs
    venue: CSME
    year: 2025
  - title: Crucial Technologies of Unmanned Aerial Vehicles for Surveillance and Intelligence Reconnaissance
    venue: CSME
    year: 2025
  projects:
  - title: 無人機用複合動力系統 HIL 研究計畫
    url: /projects/#uav-hybrid-propulsion-hil
  - title: 大型無人直升機地面動態測試與模擬飛行驗證
    url: /projects/#large-unmanned-helicopter-testing
- id: physical-ai
  title: Physical AI 物理資訊人工智慧
  short: Physical AI
  scope: 研究如何把物理定律嵌入機器學習模型，使其在資料有限時仍能給出符合物理的預測，並應用於材料與結構行為等工程問題。
  topics:
  - 物理資訊神經網路（PINN）
  - 物理一致性學習
  - 參數反推
  - 不確定性量化
  - 材料組成模型
  - 結構耐震評估
  - 鋼構件行為預測
  papers:
  - title: 'ChaboGPT: A Physics-Informed Neural Network Model for Predicting Cyclic Hardening of Structural Steel from Monotonic Test Data'
    venue: Journal of Structural Engineering（已接受）
  projects:
  - title: 基於物理資訊神經網路之材料循環硬化預測與評估（與名古屋大學合作）
    url: /projects/#pinn-cyclic-hardening
  - title: 物理整合神經網路之鋼構件耐震行為預測（與名古屋大學合作）
    url: /projects/#steel-member-seismic
---
