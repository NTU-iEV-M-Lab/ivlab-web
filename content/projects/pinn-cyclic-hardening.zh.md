---
title: 基於物理資訊神經網路之材料循環硬化預測與評估計畫
titleParts:
- 基於物理資訊神經網路之
- 材料循環硬化預測與評估計畫
status: completed
category: international
subtitle: ChaboGPT：以 Physical AI 預測結構鋼材的耐震行為
partner: 日本名古屋大學
weight: 60
video: VNh7HbVTYbE
videoTitle: ChaboGPT 介紹影片
direction: physical-ai
image: videos/chabogpt-prediction.jpg
thumbFit: contain
gallery:
- src: videos/chabogpt-prediction.jpg
  video: videos/chabogpt-prediction.mp4
  caption: ChaboGPT 從一次單調拉伸試驗預測鋼材在反覆載重下的行為
  contain: true
- src: videos/chabogpt-seismic.jpg
  video: videos/chabogpt-seismic.mp4
  caption: 將預測的材料參數用於鋼構建築的地震反應分析
  contain: true
work:
- 從單調拉伸測試數據逆向推導循環硬化參數
- 在神經網路中嵌入力學控制方程式，確保預測符合物理
- 結合蒙地卡羅模擬與有限元素分析，量化材料層級不確定性對巨觀結構的影響
outcomes:
- ChaboGPT：只需一次標準拉伸試驗，就能預測鋼材在地震反覆載重下的行為
- 用於評估鋼梁的耐震性能
- 後續研究：[ChaboGPT 第二期計畫](../steel-member-seismic/)
papers:
- 'A. Suzuki, Y.-J. Huang, C.-H. Yang, M. Maruyama, H.-Y. Tsai, T.-F. Hsu, C.-Y. Hsieh, D. Shibata, and K. Li, "ChaboGPT: A physics-informed neural network model for predicting cyclic hardening of structural steel from monotonic test data," *Journal of Structural Engineering*, accepted. https://doi.org/10.1061/JSENDH.STENG-17469'
build:
  render: always
  list: always
---
與日本名古屋大學合作，以物理資訊神經網路（PINN）從單調拉伸試驗資料預測結構鋼材的循環硬化行為，並量化材料不確定性對結構耐震性能的影響。
