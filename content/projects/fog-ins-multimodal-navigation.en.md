---
title: Development of a High-Performance Autonomous Navigation System for Unmanned Vehicles Integrating Fiber Optic Gyroscope Inertial Navigation and Multi-Modal AI Visual Perception
subtitle: 'Navigating by sight, sense of direction and memory where GNSS fails'
status: completed
category: nstc
number: NSTC 114-2221-E-002-157
period: Aug 2025 – Jul 2026
investigators:
- Kang Li (Principal Investigator)
weight: 40
direction: perception-localization
highlights:
- value: "−23.3%"
  label: Lower absolute trajectory error with our in-house FOG aiding VIO, compared with a MEMS IMU
- value: "−44.1%"
  label: Endpoint drift on a night campus route, from 3.64 m to 2.03 m
- value: About half
  label: Candidate nodes verified per revisit query, about 2.2 instead of a fixed 4
- value: "−28%"
  label: Processing time per localization on a Jetson AGX Orin, from 366 ms to 265 ms
image: images/projects/fog-ins-multimodal-navigation/campus-routes.jpg
imageAlt: NTU campus Route I (about 651 m) and Route II (about 270 m), revisited by day and at night
thumb: images/projects/fog-ins-multimodal-navigation/route-memory-posterior.jpg
gallery:
- src: images/projects/fog-ins-multimodal-navigation/route-memory-posterior.jpg
  caption: On a revisit, the system infers where the vehicle is along the sparse route memory and verifies only the few most likely nodes
- src: images/projects/fog-ins-multimodal-navigation/corridor-reconstruction.jpg
  contain: true
  caption: Indoor corridor reconstructed from depth-camera point clouds
- src: images/projects/fog-ins-multimodal-navigation/campus-day-night.jpg
  caption: Onboard camera views of the same campus route by day (left) and at night (right)
  wide: true
work:
- 'Exploring unknown environments: an Isaac Sim and ROS 2 simulation platform, goal-directed frontier exploration with navigation switching, and unknown-goal navigation on an indoor AMR'
- 'Multimodal localization and mapping: 2D LiDAR, depth cameras and an IMU fused on the AMR to reduce heading drift and improve mapping in long corridors'
- 'Route-memory revisit localization: adaptive geometric verification ordered by the sequential place posterior, with selective admission of marginal results and information-weighted multi-reference fusion'
- 'FOG inertial sensing: a static error model covering Earth rotation, constant bias, slow drift and random noise, long-duration static tests, and FOG yaw rate fed into VIO'
outcomes:
- 'In-house three-axis FOG with bias instability around 0.01 °/h and angle random walk below 0.006 °/√h, far better than the MEMS gyros in a typical INS'
- 'Revisit localization raised recall at 0.25 m/2° on 4Seasons from 71.25% to 73.84% and at 1 m/5° on Oxford RobotCar from 82.96% to 87.39% without additional false localizations; the admission model transfers across datasets without retraining'
- 'Day and night revisits of NTU campus routes raised recall within 0.25 m from 46.49% to 50.45%'
- 'On a Jetson AGX Orin, estimated energy per query fell from 8.53 J to 6.23 J, fitting limited onboard computing'
- 'FOG-aided VIO cut trajectory error on a night campus route from 5.43 m to 4.17 m and endpoint drift from 3.64 m to 2.03 m'
- 'Shown at XPONENTIAL and the 2026 Tainan Technology Industry Exhibition, and presented as a poster at the NSTC Automation Program results meeting'
papers:
- 'Chou, K. W., Huang, Y. J., & Li, K. (2026). Enhancing safety-integrity of localization systems in lane-keeping scenarios using a self-supervised spatial temporal deep network. IET Intelligent Transport Systems, 20(1), e70249.'
- 'Huang, Y. J., & Li, K. (2026). Improved visibility for monocular camera-based perception in autonomous driving systems under rain with fog: An efficient vision transformer approach. Expert Systems with Applications, 313, 130661.'
- 'Li, M. F., Huang, Y. J., Chou, K. H., Fang, C. C., & Li, K. (2026). A sequential constructive reinforcement learning approach to heterogeneous and dynamic multi-vehicle routing. In 2026 IEEE/ASME International Conference on Advanced Intelligent Mechatronics (AIM), Genova, Italy (pp. 1-9).'
- 'Huang, C. F., & Li, K. (2026). Balancing tracking and stability in high-dynamic path-following of 4WD autonomous vehicles via MPC with dynamic weighting and slip-ratio-constrained torque allocation. IEEE Transactions on Control Systems Technology.'
- 'Wu, X. R., Huang, J. W., & Li, K. (2025). High-performance fiber optic gyroscope for inertial navigation systems. In CSME 2025, National Yang Ming Chiao Tung University, Hsinchu.'
build:
  render: always
  list: always
---
Inspired by how humans perceive space and make motion decisions, this project develops an AI navigation system for maritime, ground and aerial autonomous vehicles that keeps them localizing and navigating when GNSS fails through blockage, interference or spoofing.

<!--more-->

## The problem

Many autonomous vehicles localize with GNSS, high-definition maps and LiDAR. GNSS can fail indoors, among buildings, underground or in disaster zones. HD maps are costly to build and maintain and must be redone when the environment changes. LiDAR adds cost, computing load and power draw to small vehicles. In disaster response, areas people cannot reach are rarely mapped in advance, so vehicles end up remote-controlled. This project asks how a vehicle can be deployed quickly and keep localizing reliably with limited GNSS, no complete map and constrained onboard computing.

## The idea: sight, sense of direction and memory

People entering an unfamiliar place do not need a full map. They look around, keep a sense of direction, and remember the way so they recognize where they are next time. For the vehicle, sight is AI visual perception, the sense of direction is inertial sensing built around the three-axis fiber optic gyroscope (FOG) made in our lab, and memory is a sparse route memory saved along the path.

## First entry: exploring the unknown

With a goal but no usable map, the vehicle builds a local map as it measures, and advances through frontiers, the boundaries between known free space and unknown space, as intermediate goals. Once the destination falls inside the known area it navigates there directly. The team built a simulation platform in Isaac Sim connected to ROS 2, then fused 2D LiDAR, depth cameras and an IMU on an indoor autonomous mobile robot (AMR) to demonstrate unknown-goal navigation and reduce heading drift and mapping errors in long corridors.

## Coming back: route memory and revisit localization

A driven route is stored as a sparse route memory: a node about every 4 m, each holding only a reference image, an image descriptor, local features and 3D landmarks, with no dense map of the whole site. On a revisit, the system first infers where the vehicle probably is along the route from live images and recent motion, then runs feature matching and geometric solving only on the few most likely nodes. The project adds two methods. Selective admission recovers marginal results that would otherwise be discarded but are in fact usable. Information-weighted multi-reference fusion combines several accepted results according to their geometric information.

Compared with always verifying four nodes, the complete system verifies about 2.2 nodes on average while raising the localization rate, with no additional false localizations. It was validated on the 4Seasons and Oxford RobotCar public datasets and on day and night drives on the NTU campus, with runtime and energy measured on a Jetson AGX Orin.

## The fiber optic gyroscope: a steady sense of direction

Over long runs of visual-inertial odometry (VIO), gyroscope bias and noise accumulate into heading and trajectory error. The three-axis FOG developed and built in our lab measures angular rate through the Sagnac effect, with bias instability around 0.01 °/h, far below a typical MEMS gyro. The team built a static error model covering Earth rotation, constant bias, slow drift and random noise, ran long-duration static tests, and fed the FOG yaw rate into VIO. On a night campus route, trajectory error fell by 23.3% and endpoint drift by 44.1%.

Vision recognizes the environment and corrects the pose against the route memory; the FOG keeps heading and motion estimates stable between corrections. Together they let a vehicle localize reliably without an HD map, using few nodes and little computation.
