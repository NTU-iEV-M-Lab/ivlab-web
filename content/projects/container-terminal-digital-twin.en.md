---
title: Digital Twin Cross-Platform Collaborative R&D for Intelligent Automation of Container Terminal Vehicles
subtitle: Autonomous straddle carriers at the Port of Taichung
status: completed
category: nstc
partner: Chenxi Precision
weight: 5
video: vw9U3gArGp8
videoTitle: Autonomous straddle carrier at the Port of Taichung
links:
- label: 'NTU College of Engineering news: smart ports and digital twin collaboration with UBC (Chinese)'
  url: https://www.eng.ntu.edu.tw/TC/news_in.aspx?chk=f301fdc3-12d7-4c5f-827d-8a2c80bbf612&cid=81&id=6517&mid=9
direction: perception-localization
work:
- 'Perception: six RGB-D cameras detect people, vehicles and containers, estimate clearance to the vehicle body and overlay predicted wheel paths on a bird’s-eye view'
- 'Localization: FAST-LIO2 fuses 3D LiDAR and IMU and registers to a fixed site map for continuous position and heading'
- 'Planning: forward and reverse paths planned from the vehicle outline, turning radius and no-go zones, reaching each goal at the required heading'
- 'Control: curvature-based lateral control for four-wheel steering with lead and feedforward compensation of the electro-hydraulic steering delay, plus PI speed control'
- 'Functional safety: operational design domain per ISO 3691-4 and ISO 34503, with HARA and HAZOP hazard analysis'
- 'Digital twin: drive-by-wire retrofitting, remote operation, human–machine control switching, an Isaac Sim site model and an operations control center (OCC)'
outcomes:
- Straddle carrier teardown study, system requirements, and control and remote-operation architecture
- 22 hazards distilled into 8 safety goals and 28 functional safety requirements that guide subsystem design and testing
- LiDAR, six cameras and IMU synchronized to the onboard computer clock, cutting the image–point cloud time gap from 35.6 ms to 2.2 ms
- LiDAR–inertial localization matched hand-measured straight-line displacement within about 10 cm at several spots on site
- Steering compensation cut the effective lag in sinusoidal steering from 1.57 s to 0.54 s; over six autonomous runs, lateral, heading and speed RMS errors were 5.0 cm, 1.12° and 0.567 km/h
- 'Autonomous driving on the Chenxi site without dynamic obstacles: following planned paths forward, turning, stopping, reversing and arriving at the required heading'
- Low-speed energy prediction within ±1.3% per run; the Isaac Sim ground surface within about 3.14 cm of LiDAR measurements on average
- LabelVault, our in-house port image labeling tool that uses SAM 3 for initial masks
- Exchange with the University of British Columbia (UBC) on digital twins and field validation
image: images/projects/container-terminal-digital-twin/six-camera-bev.jpg
thumb: images/projects/container-terminal-digital-twin/thumb.jpg
highlights:
- value: 5.0 cm
  label: Lateral RMS error over six autonomous runs (about 684 m)
- value: "< 10 cm"
  label: Arrival position error of 9.8 and 7.8 cm in two navigation cases, heading error about 1°
- value: 684 m
  label: Six consecutive autonomous segments, 26.8 minutes in total
- value: "28"
  label: Functional safety requirements derived from 22 hazards and 8 safety goals
gallery:
- src: images/projects/container-terminal-digital-twin/site-overview.jpg
  caption: 'Operating area at the Chenxi site: shared work zone, temporary storage, outbound and parking area, and final placement area'
  wide: true
- src: images/projects/container-terminal-digital-twin/pointcloud-map.jpg
  caption: Fixed site map built from several LiDAR drives (0.2 m voxels), colored by height
- src: images/projects/container-terminal-digital-twin/autonomous-runs.jpg
  caption: Vehicle-center trajectories of six consecutive autonomous segments along the south road, east corner and north road
  contain: true
- src: images/projects/container-terminal-digital-twin/isaac-sim-model.jpg
  caption: The Chenxi site rebuilt in Isaac Sim
  contain: true
- src: images/projects/container-terminal-digital-twin/isaac-sim-compare.jpg
  caption: 'East equipment area: photo (left) and simulation from the same viewpoint (right)'
  wide: true
build:
  render: always
  list: always
---
An NSTC industry–academia collaboration project on forward-looking technologies. National Taiwan University and Chenxi Precision established the Building and Port Automated Vehicle R&D Sub-Center to make container-terminal straddle carriers and terminal trucks driverless for horizontal container transport, with the Port of Taichung as the validation site. Our lab developed and integrated the perception, planning, control and digital twin systems.

<!--more-->

## The operation and its difficulties

At the Chenxi site, AGVs bring containers to the outbound area, and the straddle carrier then moves them to temporary storage or the final placement area. A straddle carrier steers both front and rear wheels, so its tail sweeps outward in turns: even when the vehicle center follows the path, a corner can hit a container beside the road. The gantry, cab and lifted container also hide the ground next to the vehicle. The system has to handle precise localization, all-round perception, the full swept area of the vehicle and the delay of electro-hydraulic steering together.

## Safety design

Safety design follows ISO 3691-4, with the operational design domain defined with reference to ISO 34503. The team ran hazard analyses (HARA and HAZOP) on driving, container lifting and human takeover, distilling 22 hazards into 8 safety goals and 28 functional safety requirements. For example, only one control source may be active at any time; if communication with the control center is lost beyond a time limit, the vehicle slows and stops on its own; and after an emergency stop there is no automatic reset, so work resumes only after an authorized person confirms and self-checks pass. The control center dispatches vehicles, coordinates right of way and monitors progress, while an independent onboard safety monitor can brake on its own when it detects danger.

## The autonomous driving system

- **Hardware and time synchronization**: six RGB-D depth cameras, a 32-beam LiDAR and an inertial navigation unit connect to the onboard computer. Aligning all sensors to the computer clock cut the image–point cloud time gap from 35.6 ms to 2.2 ms.
- **Localization**: FAST-LIO2 fuses LiDAR and IMU for continuous motion, registered to a fixed site map built from several drives. Straight-line displacement matched hand measurements within about 10 cm at several spots.
- **Perception**: six camera views detect people, vehicles and containers, estimate clearance to the vehicle body using depth, and overlay predicted wheel paths on a bird’s-eye view. Images are labeled with our in-house LabelVault tool.
- **Navigation**: forward and reverse paths are planned from the vehicle outline, turning radius and no-go zones, checking the area swept by the front and tail and meeting both position and heading at the goal.
- **Control**: curvature-based lateral control with four-wheel steering geometry, with lead and feedforward compensation that cut the effective lag in sinusoidal steering from 1.57 s to 0.54 s; lookup-table plus PI speed control.
- **Energy and simulation**: a low-speed energy prediction model within ±1.3% per run, and an Isaac Sim model of the site whose ground surface is within about 3.14 cm of LiDAR measurements on average.

## Field validation

Without dynamic obstacles, the straddle carrier completed six consecutive autonomous segments totaling 26.8 minutes and about 684 m, with lateral, heading and speed RMS errors of 5.0 cm, 1.12° and 0.567 km/h. In two navigation cases the arrival position error was 9.8 and 7.8 cm and the heading error 1.1° and 0.8°. The vehicle follows planned paths forward, turns, stops, reverses and arrives at the required heading.

## Next steps

The next phase will validate obstacle avoidance, slowing and emergency stops on the vehicle with pedestrians crossing and other vehicles cutting in, and check test scenarios and pass criteria against each of the 28 functional safety requirements.
