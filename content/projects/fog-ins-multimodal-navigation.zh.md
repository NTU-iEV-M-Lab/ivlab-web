---
title: 結合光纖陀螺儀慣性導航及多模態AI視覺感知技術之高性能無人載具自主定位導航系統研發
titleParts:
- '結合光纖陀螺儀慣性導航及'
- '多模態AI視覺感知技術之'
- '高性能無人載具'
- '自主定位導航系統研發'
subtitle: 以視覺、方向感與記憶導航：GNSS 受限環境的自主定位
status: completed
category: nstc
number: NSTC 114-2221-E-002-157
period: 2025 年 8 月 – 2026 年 7 月
investigators:
- 李綱（計畫主持人）
weight: 40
direction: perception-localization
highlights:
- value: "−23.3%"
  label: 實驗室自製 FOG 輔助 VIO，絕對軌跡誤差較 MEMS-IMU 降低
- value: "−44.1%"
  label: 校園夜間路線終點漂移由 3.64 m 降至 2.03 m
- value: 約一半
  label: 重訪定位只需驗證約 2.2 個候選節點（原本固定 4 個）
- value: "−28%"
  label: Jetson AGX Orin 每次定位處理時間由 366 ms 降至 265 ms
image: images/projects/fog-ins-multimodal-navigation/campus-routes.jpg
imageAlt: 臺大校園實車路線 I（約 651 m）與路線 II（約 270 m），分別在白天與夜間重訪
thumb: images/projects/fog-ins-multimodal-navigation/route-memory-posterior.jpg
gallery:
- src: images/projects/fog-ins-multimodal-navigation/route-memory-posterior.jpg
  caption: 重訪時在稀疏路線記憶上推論載具所在位置，只對機率最高的少數節點做幾何驗證
- src: images/projects/fog-ins-multimodal-navigation/corridor-reconstruction.jpg
  contain: true
  caption: 以深度相機點雲重建的室內走廊
- src: images/projects/fog-ins-multimodal-navigation/campus-day-night.jpg
  caption: 同一條校園路線在白天（左）與夜間（右）的車載相機畫面
  wide: true
work:
- 未知環境探索：在 Isaac Sim 與 ROS 2 建立模擬平台，發展目標導向的 frontier 探索與導航切換，並在室內 AMR 上完成未知目標導航
- 多模態定位與建圖：AMR 整合二維光達、深度相機與 IMU，改善長直走廊等退化環境的航向漂移與建圖品質
- 路線記憶式重訪定位：以序列位置推論安排自適應幾何驗證，並提出選擇性定位結果採信與資訊加權多參考定位融合
- FOG 慣性感測：建立考量地球自轉、固定偏差、慢速漂移與隨機雜訊的靜態誤差模型，完成長時間靜置量測，並將 FOG 偏航角速度接入 VIO
outcomes:
- 實驗室自製三軸 FOG：偏置不穩定度約 0.01 °/h、角隨機游走低於 0.006 °/√h，遠優於一般慣性導航常用的 MEMS 陀螺儀
- 重訪定位在 4Seasons 將 0.25 m/2° 內的定位成功率由 71.25% 提升至 73.84%，在 Oxford RobotCar 將 1 m/5° 內由 82.96% 提升至 87.39%，錯誤定位未增加，採信模型跨資料集不需重新訓練
- 臺大校園日夜實車重訪的 0.25 m 內定位成功率由 46.49% 提升至 50.45%
- 在 Jetson AGX Orin 上，每次查詢的估計能耗由 8.53 J 降至 6.23 J，可在有限車載運算下執行
- FOG 偏航輔助 VIO 在校園夜間路線將軌跡誤差由 5.43 m 降至 4.17 m、終點漂移由 3.64 m 降至 2.03 m
- 成果於 XPONENTIAL 國際無人系統展及 2026 臺南市科技產業研討暨策展展示，並於國科會工程處自動化學門成果發表會發表海報
papers:
- 'Chou, K. W., Huang, Y. J., & Li, K. (2026). Enhancing safety-integrity of localization systems in lane-keeping scenarios using a self-supervised spatial temporal deep network. IET Intelligent Transport Systems, 20(1), e70249.'
- 'Huang, Y. J., & Li, K. (2026). Improved visibility for monocular camera-based perception in autonomous driving systems under rain with fog: An efficient vision transformer approach. Expert Systems with Applications, 313, 130661.'
- 'Li, M. F., Huang, Y. J., Chou, K. H., Fang, C. C., & Li, K. (2026). A sequential constructive reinforcement learning approach to heterogeneous and dynamic multi-vehicle routing. In 2026 IEEE/ASME International Conference on Advanced Intelligent Mechatronics (AIM), Genova, Italy (pp. 1-9).'
- 'Huang, C. F., & Li, K. (2026). Balancing tracking and stability in high-dynamic path-following of 4WD autonomous vehicles via MPC with dynamic weighting and slip-ratio-constrained torque allocation. IEEE Transactions on Control Systems Technology.'
- '吳星融、黃君偉、李綱（2025）。慣性導航系統之高性能的光纖陀螺儀。CSME 2025，中國機械工程學會年會暨第42屆全國學術研討會，國立陽明交通大學，新竹。'
build:
  render: always
  list: always
---
以人類的空間感知與運動決策模式為靈感，開發適用於海、陸、空自主載具的 AI 導航系統，使載具在 GNSS 因遮蔽、干擾或欺騙而失效時仍能自主定位與導航。

<!--more-->

## 要解決的問題

許多自主載具依賴 GNSS、高精地圖與光達定位。但 GNSS 在室內、建物遮蔽、地下空間或災區可能失效；高精地圖建置與維護成本高，環境一變就得重新製圖；光達則加重小型載具的成本、運算量與耗電。以救災為例，人員難以抵達的區域往往沒有事先建圖的條件，載具只能靠人工遙控。本計畫要回答的是：在 GNSS 受限、沒有完整地圖、車載運算又有限的條件下，如何讓載具快速部署並持續可靠地定位導航。

## 構想：視覺、方向感與記憶

人進入陌生環境時不需要完整地圖：用眼睛觀察環境、用方向感維持行進方向，並把沿途經驗記下來，再次經過時憑記憶認出所在位置。對應到自主載具，「視覺」是 AI 視覺感知，「方向感」是以實驗室自製三軸光纖陀螺儀（FOG）為核心的慣性感測，「記憶」則是沿行駛路線保存的稀疏路線記憶。

## 首次進場：探索未知環境

載具只有任務目標、沒有可用地圖時，一邊量測一邊建立局部地圖，並以 frontier（已知自由空間與未知區域的交界）作為中繼目標逐步推進；目的地進入已知範圍後改為直接導航。團隊在 Isaac Sim 建立模擬平台並與 ROS 2 串接，再於室內自主移動機器人（AMR）上整合二維光達、深度相機與 IMU，完成未知目標導航，並改善長直走廊中的航向漂移與建圖品質。

## 再次經過：路線記憶與重訪定位

走過的路線保存為稀疏路線記憶：約每 4 公尺一個節點，每個節點只存參考影像、影像描述子、局部特徵與三維地標，不需重建整個場域的密集地圖。重訪時，系統先用即時影像與前後運動推論載具在路線上的可能位置，再只對機率最高的少數節點做特徵匹配與幾何求解。本計畫另外提出兩個方法：「選擇性定位結果採信」回收原本會被捨棄、但其實可用的邊際結果；「資訊加權多參考定位融合」依幾何資訊量融合多個可接受的結果。

與固定驗證 4 個節點的作法相比，完整系統平均只需驗證約 2.2 個節點，定位成功率反而提高，錯誤定位沒有增加。方法在 4Seasons、Oxford RobotCar 兩個公開資料集與臺大校園日夜實車上驗證，並在 Jetson AGX Orin 嵌入式平台上量測運算時間與能耗。

## 光纖陀螺儀：穩定的方向感

視覺慣性里程計（VIO）長時間運行時，陀螺儀的偏差與雜訊會累積成航向與軌跡誤差。實驗室自主研發與製作的三軸 FOG 利用 Sagnac 效應量測角速度，偏置不穩定度約 0.01 °/h，遠低於一般 MEMS 陀螺儀。團隊建立了考量地球自轉、固定偏差、慢速漂移與隨機雜訊的靜態誤差模型，完成長時間靜置量測，並把 FOG 的偏航角速度接入 VIO。在校園夜間路線上，軌跡誤差降低 23.3%，終點漂移降低 44.1%。

視覺負責辨識環境並提供相對於路線記憶的修正，FOG 負責在兩次修正之間維持穩定的航向與運動估測。兩者互補，使載具不需高精地圖，以少量節點與低運算成本就能可靠定位。
