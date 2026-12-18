---
title: Research
description: 'Five research directions: autonomous driving perception, localization and navigation; vehicle dynamics control and by-wire chassis; heterogeneous multi-vehicle coordination and UAV swarm control; UAV flight control and system integration; and Physical AI.'
intro: The lab’s research is organized into five directions. Each states its scope and lists representative work. Past achievements such as the Port of Taichung autonomous straddle carrier, the Dubai World Challenge and the campus delivery robot are on the home page.
directions:
- id: perception-localization
  title: Autonomous Driving Perception, Localization and Navigation
  scope: How an autonomous vehicle can perceive its surroundings, localize and navigate reliably in adverse weather and when GNSS is blocked or disturbed, spanning perception, localization, navigation and integrity monitoring.
  topics:
  - Perception
  - Multi-sensor fusion
  - Localization and mapping
  - GNSS/INS integration
  - Inertial navigation
  - Integrity monitoring
  - Navigation and path planning
  items:
  - title: Perception in Rain and Fog
    desc: An efficient Vision Transformer that restores visibility for monocular cameras in rain and fog.
    venue: Expert Systems with Applications, 2026
    media:
    - video: /videos/carla.mp4
      caption: Fog simulation in CARLA
  - title: Localization Integrity Monitoring
    desc: Fault detection and exclusion (FDE) with a self-supervised spatial-temporal network and a gated Transformer.
    venue: IET Intelligent Transport Systems, 2026; CSME 2025
  - title: Fiber Optic Gyroscope Inertial Navigation with Vision
    desc: An in-house three-axis FOG fused with vision localizes by day and night without GNSS.
    funding: NSTC project
    link:
      url: /projects/#fog-ins-multimodal-navigation
    media:
    - image: /images/research/fog-gyroscope.jpg
      caption: Three-axis FOG built in our lab
    - image: /images/research/fog-mobile-robot.jpg
      caption: Mobile robot with FOG and vision
- id: vehicle-dynamics
  title: Vehicle Dynamics Control and By-Wire Chassis
  scope: Motion control of vehicles in high-dynamic and near-limit conditions, and the modeling and validation of by-wire chassis systems, so that autonomous vehicles track accurately while remaining stable.
  topics:
  - Vehicle dynamics modeling
  - Model predictive control
  - Path tracking
  - Torque allocation
  - Stability control
  - Steer-by-wire
  - Model-in-the-loop validation
  items:
  - title: High-Dynamic Path Following for 4WD Autonomous Vehicles
    desc: Dynamically weighted MPC with slip-ratio-constrained torque allocation balances tracking accuracy and stability.
    venue: IEEE Transactions on Control Systems Technology, 2026
    media:
    - video: /videos/carsim1.mp4
      caption: High-speed trajectory tracking (I)
    - video: /videos/carsim2.mp4
      caption: High-speed trajectory tracking (II)
  - title: Steer-by-Wire Modeling
    desc: A steer-by-wire model with steering-mechanism nonlinearities, validated in model-in-the-loop simulation.
    venue: Journal of the Chinese Institute of Engineers, 2025
- id: multi-vehicle
  title: Heterogeneous Multi-Vehicle Coordination and UAV Swarm Control
  scope: How fleets of heterogeneous unmanned vehicles allocate tasks, plan routes and act together, and how command and mission continuity are maintained when bandwidth is limited or links are intermittent.
  topics:
  - Task allocation
  - Multi-vehicle routing
  - Reinforcement learning
  - Swarm control
  - Air-ground coordination
  - Networked control under constrained communication
  - Language-model tasking
  - SIL/HIL simulation
  items:
  - title: Heterogeneous Multi-Vehicle Routing
    desc: Sequential constructive reinforcement learning for heterogeneous, dynamic multi-vehicle routing.
    venue: IEEE/ASME AIM 2026
    media:
    - video: /videos/routing.mp4
      caption: Dynamic multi-vehicle routing
  - title: UAV Swarm Control
    desc: AI turns spoken orders into team commands; a relay drone restores links blocked by terrain.
    partner: UC Berkeley
    media:
    - video: /videos/uav-swarm-search.mp4
      caption: Two teams search their zones and find the survivor (simulation)
    - video: /videos/uav-swarm-ai-commands.mp4
      caption: AI turns one sentence into commands for each team
    - video: /videos/uav-swarm-relay.mp4
      caption: A relay drone restores the link
- id: uav-systems
  title: UAV Flight Control and System Integration
  scope: Flight control of UAVs under external disturbances and model uncertainty, together with test and validation methods at the propulsion and full-vehicle levels, to improve performance and flight safety.
  topics:
  - Flight control
  - Disturbance observation and wind rejection
  - Model uncertainty compensation
  - Hybrid propulsion and energy management
  - Hardware-in-the-loop (HIL)
  - Full-vehicle ground testing
  - Vibration analysis
  items:
  - title: Wind Drag Rejection and Model Uncertainty Compensation for Quadrotors
    desc: A wind drag observer and a neural network observer compensate for drag, mass and propeller mismatch.
    media:
    - video: /videos/uav-wind-rejection.mp4
      caption: Wind
    - video: /videos/uav-wind-mass.mp4
      caption: Wind and mass mismatch
    - video: /videos/uav-wind-propeller.mp4
      caption: Wind and a smaller propeller
  - title: Hybrid Propulsion HIL for UAVs
    desc: Hybrid propulsion models and an HIL test process to validate energy management and control strategies.
    funding: Research project (ongoing)
    link:
      url: /projects/#uav-hybrid-propulsion-hil
  - title: Large Unmanned Helicopter Testing and Validation
    desc: Drivetrain measurement, vibration analysis and HIL, with ground runs and simulated flight to validate full-vehicle safety.
    funding: Research project (ongoing)
    link:
      url: /projects/#large-unmanned-helicopter-testing
- id: physical-ai
  title: Physical AI
  scope: How to embed physical laws in machine learning models so that predictions remain physically consistent with limited data, applied to engineering problems such as material and structural behavior.
  topics:
  - Physics-informed neural networks (PINN)
  - Physically consistent learning
  - Inverse parameter identification
  - Uncertainty quantification
  - Constitutive modeling
  - Seismic assessment of structures
  items:
  - title: 'ChaboGPT: Seismic Behavior of Structural Steel'
    desc: Predicts the cyclic hardening of structural steel under earthquake loading from a single tensile test.
    partner: Nagoya University
    status: Paper under review
    link:
      url: /projects/#pinn-cyclic-hardening
    media:
    - video: /videos/chabogpt-prediction.mp4
      caption: Seven cyclic hardening parameters from a tensile curve
    - video: /videos/chabogpt-seismic.mp4
      caption: Earthquake response of a steel building
---
