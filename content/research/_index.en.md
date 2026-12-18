---
title: Research
description: 'Current research at the lab: autonomous container transport at the Port of Taichung, SAVLink coordination of heterogeneous unmanned vehicles, wind-robust and swarm UAV control, fiber optic gyroscope navigation, and Physical AI for structural engineering.'
intro: 'This is the lab''s current research: autonomous port transport, coordination of heterogeneous unmanned vehicles, UAV control, GPS-free navigation, and AI for structural engineering. Our earlier results, from the Dubai World Challenge to the campus delivery robot, are on the homepage.'
themes:
- id: port-autonomy
  title: Autonomous Container Transport in Ports
  summary: Driverless straddle carriers and terminal trucks for horizontal container transport at the Port of Taichung, in collaboration with the University of British Columbia (UBC).
  items:
  - 'Perception: surround-view object detection and ranging'
  - 'Planning: bird''s-eye-view (BEV) fusion and motion planning'
  - 'Control: map-based localization and path tracking'
  - Digital twin, remote operation and an operations control center (OCC)
  link:
    label: See the Port of Taichung project
    url: /projects/#container-terminal-digital-twin
  media:
  - video: /videos/port-perception.mp4
    caption: Straddle carrier surround view (left), BEV fusion (center) and map-based localization (right)
    wide: true
- id: heterogeneous-coordination
  title: Heterogeneous Unmanned Vehicle Coordination (SAVLink)
  summary: Aerial and ground robots that divide a shared mission among themselves under limited communication. The work combines large language models, semantic mission communication and hierarchical fleet control, moving from simulation and hardware-in-the-loop to physical tests for search and rescue, disaster assessment and inspection.
  items:
  - Large language models that turn mission intent into commands for each vehicle
  - SAVLink semantic mission communication, saving bandwidth and resisting interference
  - 'Hierarchical control: fleet task allocation and onboard autonomy'
  - Dual-link communication management and mobile relays
  - Software-in-the-loop (SIL) and hardware-in-the-loop (HIL) validation
  - CARLA + SUMO co-simulation and multi-vehicle routing
  link:
    label: See the SAVLink project
    url: /projects/#savlink
  media:
  - video: /videos/routing.mp4
    caption: Dynamic multi-vehicle routing
  - video: /videos/carla.mp4
    caption: CARLA and SUMO traffic simulation
- id: uav-systems
  title: UAV Control and Swarms
  summary: Quadrotors that track trajectories accurately under strong wind and model mismatch, and drone teams directed by one spoken sentence, even over weak radio links. Swarm control is joint work with the University of California, Berkeley.
  items:
  - Wind drag observer that estimates the wind and cancels its drag
  - Model uncertainty compensation for mass and propeller mismatch
  - 'Neural network observer for attitude dynamics: lower tracking error in indoor tests with wind up to 9.4 m/s'
  - AI mission commands that turn one spoken sentence into commands for each team
  - LoRa and Wi-Fi links, with a relay drone when terrain blocks the signal
  - Hybrid-electric propulsion and hardware-in-the-loop (HIL) testing
  media:
  - video: /videos/uav-wind-rejection.mp4
    caption: Quadrotor wind rejection test, indoors
  - video: /videos/uav-swarm-search.mp4
    caption: Two drone teams search their zones (simulation)
- id: navigation
  title: Localization and Inertial Navigation
  summary: GNSS can fail through blockage, interference or spoofing. Our in-house three-axis fiber optic gyroscope (FOG), fused with vision, keeps localization accurate without GPS.
  items:
  - Three-axis FOG built in our lab, with lower drift than typical MEMS gyros
  - FOG and vision fusion for GPS-free localization by day and at night
  - GNSS/INS integration and integrity monitoring (fault detection and exclusion)
  - Interference-resilient and backup positioning
  link:
    label: See the FOG project
    url: /projects/#fog-ins-multimodal-navigation
  media:
  - image: /images/research/fog-gyroscope.jpg
    caption: Three-axis fiber optic gyroscope built in our lab
  - image: /images/research/fog-mobile-robot.jpg
    caption: Mobile robot with FOG and vision
- id: physical-ai
  title: Physical AI for Structural Engineering
  summary: 'Our physics-informed neural networks applied to civil engineering: predicting how structural steel behaves under earthquake loading from a single standard tensile test.'
  items:
  - 'ChaboGPT: cyclic hardening parameters of steel from monotonic tensile test data'
  - Seismic evaluation of steel beams under earthquake-type cyclic loading
  - Co-developed with Nagoya University, Japan; joint paper under review
  link:
    label: See the ChaboGPT project
    url: /projects/#pinn-cyclic-hardening
  media:
  - image: /images/research/chabogpt-physical-ai.jpg
    caption: ChaboGPT predicts seven cyclic hardening parameters from a monotonic tensile curve
  - video: /videos/chabogpt-seismic.mp4
    caption: Earthquake response of a steel building with the predicted parameters
---
