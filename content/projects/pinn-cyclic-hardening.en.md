---
title: Physics-Informed Neural Network-Based Material Cyclic Hardening Prediction and Assessment
status: completed
category: international
subtitle: 'ChaboGPT: Physical AI for the seismic behavior of structural steel'
partner: Nagoya University, Japan
weight: 60
video: VNh7HbVTYbE
videoTitle: Introducing ChaboGPT
direction: physical-ai
image: videos/chabogpt-prediction.jpg
thumbFit: contain
gallery:
- src: videos/chabogpt-prediction.jpg
  video: videos/chabogpt-prediction.mp4
  caption: ChaboGPT predicts how steel behaves under cyclic loading from one monotonic tensile test
  contain: true
- src: videos/chabogpt-seismic.jpg
  video: videos/chabogpt-seismic.mp4
  caption: The predicted material parameters used in the earthquake response analysis of a steel building
  contain: true
work:
- Inverse identification of cyclic hardening parameters from monotonic tensile test data
- Governing equations from solid mechanics embedded in the network for physical consistency
- Monte Carlo simulation with finite element analysis to quantify how material-level uncertainty affects structural behavior
outcomes:
- ChaboGPT predicts how structural steel behaves under earthquake loading from a single standard tensile test
- Used to evaluate the seismic performance of steel beams
- 'Follow-on research: [ChaboGPT phase 2](../steel-member-seismic/)'
papers:
- 'A. Suzuki, Y.-J. Huang, C.-H. Yang, M. Maruyama, H.-Y. Tsai, T.-F. Hsu, C.-Y. Hsieh, D. Shibata, and K. Li, "ChaboGPT: A physics-informed neural network model for predicting cyclic hardening of structural steel from monotonic test data," *Journal of Structural Engineering*, accepted. https://doi.org/10.1061/JSENDH.STENG-17469'
build:
  render: always
  list: always
---
With Nagoya University, Japan, this project uses physics-informed neural networks (PINNs) to predict the cyclic hardening of structural steel from monotonic tensile test data, and to quantify how material uncertainty affects seismic performance of structures.
