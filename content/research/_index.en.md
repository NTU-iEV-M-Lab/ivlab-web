---
title: Research
description: "Five research directions: autonomous driving perception and localization, vehicle dynamics control and by-wire chassis, heterogeneous multi-vehicle coordination and UAV swarm control, UAV flight control and system integration, and Physical AI."
showMedia: false
intro: Our research is organized into five areas, each listing its current projects and lines of publications. Our results, including the autonomous straddle carriers at the Port of Taichung, the Dubai World Challenge and the campus delivery robot, are on the homepage.
directions:
- id: perception-localization
  title: Autonomous Driving Perception and Localization
  summary: All-weather perception and high-integrity localization that keep autonomous driving systems reliable in adverse weather and under GNSS outages.
  projects:
  - title: Perception in Rain and Fog
    venue: Expert Systems with Applications 2026
    summary: An efficient Vision Transformer that improves visibility for monocular camera perception in rain with fog.
    media:
    - video: /videos/carla.mp4
      caption: Fog simulation in CARLA
  - title: Localization Integrity Monitoring
    venue: IET Intelligent Transport Systems 2026; CSME 2025
    summary: Fault detection and exclusion (FDE) with a self-supervised spatial-temporal network and a gated Transformer, raising the safety integrity of localization in lane keeping.
  - title: High-Performance Fiber Optic Gyroscope for Inertial Navigation
    venue: NSTC project
    summary: GNSS can fail through blockage, interference or spoofing. Our in-house three-axis FOG has lower drift than typical MEMS gyros and, fused with vision on a mobile robot, localizes accurately without GPS by day and at night.
    link:
      label: See the project
      url: /projects/#fog-ins-multimodal-navigation
    media:
    - image: /images/research/fog-gyroscope.jpg
      caption: Three-axis FOG built in our lab
    - image: /images/research/fog-mobile-robot.jpg
      caption: Mobile robot with FOG and vision
- id: vehicle-dynamics
  title: Vehicle Dynamics Control and By-Wire Chassis
  summary: By-wire chassis modeling, including steer-by-wire, and high-dynamic path tracking and torque allocation control that balance tracking accuracy with vehicle stability.
  projects:
  - title: High-Dynamic Path Following for 4WD Autonomous Vehicles
    venue: IEEE Transactions on Control Systems Technology 2026
    summary: MPC with dynamic weighting and slip-ratio-constrained torque allocation balances tracking and stability in high-dynamic path following.
    media:
    - video: /videos/carsim1.mp4
      caption: High-speed trajectory tracking (I)
    - video: /videos/carsim2.mp4
      caption: High-speed trajectory tracking (II)
  - title: Steer-by-Wire Modeling
    venue: Journal of the Chinese Institute of Engineers 2025
    summary: Steer-by-wire models that account for nonlinearities in the steering mechanism, validated in model-in-the-loop (MIL) simulation.
- id: multi-vehicle
  title: Heterogeneous Multi-Vehicle Coordination and UAV Swarm Control
  summary: Task allocation, path planning and swarm control for heterogeneous unmanned vehicles, with cooperative operation and mission continuity under constrained communication.
  projects:
  - title: Heterogeneous Multi-Vehicle Routing
    venue: IEEE/ASME AIM 2026
    summary: A sequential constructive reinforcement learning approach to heterogeneous and dynamic multi-vehicle routing.
    media:
    - video: /videos/routing.mp4
      caption: Dynamic multi-vehicle routing
  - title: Swarm Control of Unmanned Aerial Vehicles
    venue: With UC Berkeley
    summary: One spoken sentence directs whole drone teams, even with weak radio links. AI turns speech into commands for each team, and LoRa and Wi-Fi links use a relay drone when terrain blocks the signal.
    media:
    - video: /videos/uav-swarm-search.mp4
      caption: Two teams search their zones and find the survivor (simulation)
    - video: /videos/uav-swarm-ai-commands.mp4
      caption: AI turns one sentence into commands for each team
    - video: /videos/uav-swarm-relay.mp4
      caption: A relay drone restores the link
  - title: 'SAVLink: Heterogeneous Unmanned Vehicle Coordination'
    venue: Research vision
    summary: Extends SDN-based UAV swarm research to mixed aerial and ground fleets, combining large language models and semantic mission communication so missions continue when bandwidth is limited or links drop.
    media:
    - youtube: UeHP9SrSc1M
      caption: SAVLink research vision video
- id: uav-systems
  title: UAV Flight Control and System Integration
  summary: Flight control, disturbance rejection and model uncertainty compensation, hybrid propulsion, and full-vehicle testing to improve UAV performance and flight safety.
  projects:
  - title: Wind Drag Rejection and Model Uncertainty Compensation for Quadrotors
    summary: A wind drag observer cancels drag, compensation handles mass and propeller mismatch, and a neural network observer corrects attitude dynamics. Indoor tests with wind up to 9.4 m/s showed lower tracking error in all four cases.
    media:
    - video: /videos/uav-wind-rejection.mp4
      caption: Wind
    - video: /videos/uav-wind-mass.mp4
      caption: Wind and mass mismatch
    - video: /videos/uav-wind-propeller.mp4
      caption: Wind and a smaller propeller
  - title: Hybrid Propulsion HIL for UAVs
    summary: System architecture and mathematical models of hybrid propulsion, with a hardware-in-the-loop (HIL) test process to validate energy management and control strategies.
    link:
      label: See the project
      url: /projects/#uav-hybrid-propulsion-hil
  - title: Large Unmanned Helicopter Testing and Validation
    summary: Drivetrain measurement, vibration analysis, flight control and HIL, with ground runs and simulated flight to validate performance and safety before real flight tests.
    link:
      label: See the project
      url: /projects/#large-unmanned-helicopter-testing
- id: physical-ai
  title: Physical AI
  summary: Combining physical laws with machine learning, including physics-informed neural networks, to predict structural and material behavior in engineering applications.
  projects:
  - title: 'ChaboGPT: Seismic Behavior of Structural Steel'
    venue: With Nagoya University
    summary: Predicts the cyclic hardening of structural steel under earthquake loading from a single standard tensile test, and evaluates steel beams under cyclic loading. Joint paper under review.
    link:
      label: See the project
      url: /projects/#pinn-cyclic-hardening
    media:
    - video: /videos/chabogpt-prediction.mp4
      caption: Seven cyclic hardening parameters from a tensile curve
    - video: /videos/chabogpt-seismic.mp4
      caption: Earthquake response of a steel building
---
