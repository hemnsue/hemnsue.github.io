// Showcase content. Each item becomes a card on the home page and links to its detail page.
export const work = [
  { slug: 'perception', tag: 'perception', title: 'Perception & traversability',
    summary: 'Terrain segmentation, stereo geometry and object tracking, fused into navigation costmaps.',
    metric: '12.6-14.5 Hz · obstacle IoU 69 → 93%' },
  { slug: 'recovery', tag: 'reliability', title: 'Fault diagnosis & recovery',
    summary: 'Finds the failed subsystem, stops safely, recovers only what broke, resumes.',
    metric: 'interventions 30-45 → 0-2 / hr' },
  { slug: 'localization', tag: 'state estimation', title: 'Localization & fusion',
    summary: 'Dual EKF, GPS quality gating, slip-aware self-calibrating wheel odometry.',
    metric: '15 cm · survives GPS dropouts' },
  { slug: 'navigation', tag: 'navigation', title: 'Navigation & control',
    summary: 'Controller tuning for 4-ton payloads, speed profiles, behavior trees, the mission state machine.',
    metric: '3.2 / 5.4 / 7 km/h · 4 t' },
  { slug: 'route-following', tag: 'planning', title: 'Route following', wip: true,
    summary: 'Three-layer authority design for lane-disciplined driving, simulation-validated first.',
    metric: 'coming soon' },
  { slug: 'production', tag: 'deployment', title: 'From prototype to production',
    summary: "The world's first coir-beating autonomous UGV as an intern; now 7 customer sites in India and the UAE.",
    metric: '7 sites · 2 countries' },
];

export const projects = [
  { slug: 'xlr8-drone', tag: 'drone · team', title: 'XLR_8 autonomous drone',
    summary: 'Vice captain and controls lead. Helipad detection and precision landing with sensor fusion.',
    metric: 'AIR 13 · SAE India · 10 cm landing' },
  { slug: 'modudrivex', tag: 'simulation', title: 'ModuDriveX',
    summary: 'A modular end-to-end autonomous driving stack in CARLA: localization, perception, planning, control.',
    metric: 'full AV stack · CARLA' },
  { slug: 'vision-indian-roads', tag: 'vision', title: 'Vision for Indian roads',
    summary: 'YOLOv7 vehicle and pedestrian detection on a custom dataset, lane detection, traffic-sign CNN.',
    metric: '98.7% on GTSRB' },
  { slug: 'jsae-ai-challenge', tag: 'competition', title: 'Japan Automotive AI Challenge',
    summary: 'Society of Automotive Engineers of Japan, 2023.',
    metric: 'global rank 8' },
];

export const findings = [
  { slug: 'one-camera-two-subscribers', tag: 'from: perception', title: 'One camera, two subscribers, 10x slower',
    summary: 'Why a second subscriber to a stereo camera driver starved every consumer, and the fix.',
    metric: '1.7 → 17.6 Hz' },
  { slug: 'terrain-model-india', tag: 'from: perception', title: 'Teaching a terrain model about India',
    summary: 'Domain adaptation with a small site dataset, without forgetting what it already knew.',
    metric: 'pixel accuracy 65 → 89%' },
  { slug: 'night-time-stereo', tag: 'from: perception', title: 'Night-time stereo lies',
    summary: 'High-gain low-light depth noise, phantom obstacles, and how to stop them causing stops.',
    metric: 'field finding' },
  { slug: 'trust-gps-heading', tag: 'from: localization', title: 'When can you trust GPS heading?',
    summary: 'Gating GNSS with heading variance and Doppler speed, including at standstill.',
    metric: 'EKF · RTK' },
];

export const tools = [
  { slug: 'rejoin', tag: 'visualizer', title: 'Path rejoin visualizer',
    summary: 'Drag offset and speed; see the quintic blend and the rejoin length it needs.', metric: 'live' },
  { slug: 'gps-gating', tag: 'playground', title: 'When to trust GPS',
    summary: 'Gate GNSS into an EKF and watch it accept or reject.', metric: 'coming soon', wip: true },
  { slug: 'trailer', tag: 'calculator', title: 'Trailer swept path',
    summary: 'Dimensions in, required corridor width out.', metric: 'coming soon', wip: true },
];

export const path = [
  { when: '2026 - now', what: 'Autonomous Control Engineer, Bullwork Mobility · technical owner of the autonomy stack' },
  { when: '2025', what: 'Junior Autonomous Control Engineer · intern before that · coir-beating UGV deployed' },
  { when: '2023 - 2025', what: 'XLR_8 drone team, vice captain & controls lead · AIR 13' },
  { when: '2021 - 2025', what: 'B.Tech, SRM IST · JSAE AI Challenge global rank 8' },
];

// Deep-dive pages under work/perception/ (not shown as home cards)
export const deepdives = [
  { slug: 'geometry', parent: 'perception', tag: 'perception · deep dive', title: 'Height, holes and water',
    summary: 'How stereo depth, a fitted ground plane and a missing-ground detector handle slopes, ditches and water.',
    metric: 'slopes · ditches · water' },
  { slug: 'costmaps', parent: 'perception', tag: 'perception · deep dive', title: 'Costmaps: where perception meets control',
    summary: 'How perception becomes costmap layers that steer, slow and stop the controller, and keep it in its corridor.',
    metric: 'layers · corridor · controller' },
  { slug: 'objects', parent: 'perception', tag: 'perception · deep dive', title: 'Objects, unknowns and terrain classes',
    summary: 'What gets tracked and why, how a genuinely unknown object is caught, and why 7 terrain classes beat 4.',
    metric: 'tracking · unknowns · 7 classes' },
  { slug: 'wheel-odometry', parent: 'localization', tag: 'localization · deep dive', title: 'Self-aware wheel odometry',
    summary: 'Wheel odometry that notices when it is slipping, recalibrates itself, and carries the vehicle through GPS-denied stretches.',
    metric: 'slip detection · self-calibration · indoor/outdoor' },
  { slug: 'ekf-fusion', parent: 'localization', tag: 'localization · deep dive', title: 'What reaches the EKF',
    summary: 'The gate that decides which sensors the filters may believe, when, and how much, plus tuning the filters so their confidence is honest.',
    metric: 'heading σ 8.5° → 3° · ~2 min GPS outage' },
  { slug: 'heading-filter', parent: 'localization', tag: 'localization · deep dive', title: 'Heading without a magnetometer',
    summary: 'A small filter that keeps a dedicated gyro honest with dual-antenna GPS heading, learns its own bias, and holds heading through dropouts.',
    metric: 'gyro + 2 antennas · ~2 min heading hold' },
];
