export type StudioTab = 'Media' | 'Canvas' | 'Tweaks' | 'Render'

export interface StudioStage {
  step: string
  tab: StudioTab
  pillLabel: string
  headline: string
  callout: string
  metric: string
  screenshotSrc: string
  screenshotAlt: string
  accentColor: '#00F0FF' | '#A855F7' | '#FF2A5F'
}

export const STUDIO_STAGES: StudioStage[] = [
  {
    step: '01',
    tab: 'Media',
    pillLabel: '1. Media',
    headline: 'Drop Raw Clips & Soundtracks.',
    callout:
      'Indexes camera motion, spoken dialogue, and music beat transients locally before a single frame leaves your drive.',
    metric: '8 Clips • Beat-Locked',
    screenshotSrc: '/studio-media.png',
    screenshotAlt: 'EDITZZ Studio Media workspace showing indexed video clips and music tracks',
    accentColor: '#00F0FF',
  },
  {
    step: '02',
    tab: 'Canvas',
    pillLabel: '2. Canvas',
    headline: 'Pick Creator Mode, Ratio & Brief.',
    callout:
      'Choose an archetype, lock 16:9, 9:16, or 1:1 framing, dial target duration, and trigger autonomous direction.',
    metric: '6 Modes • Auto-Director',
    screenshotSrc: '/studio-canvas.png',
    screenshotAlt: 'EDITZZ Studio Canvas workspace showing Creator Modes, Director Brief, and aspect ratio specs',
    accentColor: '#A855F7',
  },
  {
    step: '03',
    tab: 'Tweaks',
    pillLabel: '3. Tweaks',
    headline: 'Refine on a Beat-Snapped Timeline.',
    callout:
      'Reorder cuts, inspect motion-graphics layers, and verify multi-track SFX and music alignment down to the frame.',
    metric: '4 Tracks • Frame Accurate',
    screenshotSrc: '/studio-tweaks.png',
    screenshotAlt: 'EDITZZ Studio Tweaks workspace showing live video preview and multi-track timeline',
    accentColor: '#FF2A5F',
  },
  {
    step: '04',
    tab: 'Render',
    pillLabel: '4. Render',
    headline: 'Export 4K Cinema Masters Locally.',
    callout:
      'Compiles directly on your GPU via NVENC or Apple VideoToolbox with -14 LUFS loudness leveling and zero cloud wait.',
    metric: '4K60 Master • 0 MB Uploaded',
    screenshotSrc: '/studio-render.png',
    screenshotAlt: 'EDITZZ Studio Render workspace showing completed 4K master playback and export controls',
    accentColor: '#00F0FF',
  },
]

export type CreatorModeId =
  | 'automotive'
  | 'travel-vlog'
  | 'saas-launch'
  | 'fitness'
  | 'gaming'
  | 'talking-head'

export interface CreatorMode {
  id: CreatorModeId
  title: string
  tagline: string
  pacingBadge: string
  specLine: string
  accentColor: '#00F0FF' | '#FF2A5F' | '#A855F7'
  glowRgba: string
  screenshotSrc: string
  timelineSteps: [string, string, string]
}

export const CREATOR_MODES: CreatorMode[] = [
  {
    id: 'automotive',
    title: 'High-Octane Automotive',
    tagline:
      'Locks optical-flow speed ramps and exhaust transients straight onto heavy bass drops.',
    pacingBadge: '142 BPM • Hyper-Ramp',
    specLine: '16:9 4K • 60 fps • Speed-Ramp Sync',
    accentColor: '#FF2A5F',
    glowRgba: 'rgba(255, 42, 95, 0.26)',
    screenshotSrc: '/studio-render.png',
    timelineSteps: [
      '01. Exhaust & RPM Transient Lock',
      '02. Optical-Flow Velocity Ramps',
      '03. HUD Telemetry & Bass-Drop Cuts',
    ],
  },
  {
    id: 'travel-vlog',
    title: 'Cinematic Travel & Vlog',
    tagline:
      'Chains directional whip-pans with scenic pacing, hook opens, and smooth music dips.',
    pacingBadge: '118 BPM • Fluid Pacing',
    specLine: '16:9 / 9:16 • 60 fps • Whip Match-Cuts',
    accentColor: '#00F0FF',
    glowRgba: 'rgba(0, 240, 255, 0.24)',
    screenshotSrc: '/studio-media.png',
    timelineSteps: [
      '01. Peak-Motion Cold Open Hook',
      '02. Directional Whip & Match-Cuts',
      '03. Auto Music Ducking (-14 dB)',
    ],
  },
  {
    id: 'saas-launch',
    title: 'SaaS & Product Launch',
    tagline:
      'Holds crisp UI hero shots with minimal kinetic callouts and sharp bar transitions.',
    pacingBadge: '108 BPM • Precision Cut',
    specLine: '16:9 ProRes • 60 fps • Kinetic Callouts',
    accentColor: '#A855F7',
    glowRgba: 'rgba(168, 85, 247, 0.26)',
    screenshotSrc: '/studio-canvas.png',
    timelineSteps: [
      '01. Clean Hero Reveal Hold',
      '02. Minimal Motion GFX Callouts',
      '03. Crisp Snare-Synced End Card',
    ],
  },
  {
    id: 'fitness',
    title: 'Fitness & Gym Montage',
    tagline:
      'Snaps peak-effort reps onto driving downbeats with high-impact flash and strobe ramps.',
    pacingBadge: '136 BPM • Impact Drive',
    specLine: '9:16 4K • 60 fps • Peak-Force Cuts',
    accentColor: '#FF2A5F',
    glowRgba: 'rgba(255, 42, 95, 0.26)',
    screenshotSrc: '/studio-tweaks.png',
    timelineSteps: [
      '01. Peak-Strain Motion Detection',
      '02. Beat-Locked Strobe & Ramp Cuts',
      '03. Sub-Bass Impact & Title Slam',
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming & Esports Highlights',
    tagline:
      'Detects clutch highlight spikes and snaps 120 fps velocity curves onto snare drops.',
    pacingBadge: '148 BPM • Velocity Sync',
    specLine: '16:9 1440p • 120 fps • Snare-Drop FX',
    accentColor: '#00F0FF',
    glowRgba: 'rgba(0, 240, 255, 0.24)',
    screenshotSrc: '/studio-canvas.png',
    timelineSteps: [
      '01. Clutch Transient Spike Detection',
      '02. 120fps Velocity Speed-Ramp Curve',
      '03. Snare-Drop Flash & Impact SFX',
    ],
  },
  {
    id: 'talking-head',
    title: 'Podcast & Talking-Head Clips',
    tagline:
      'Trims silences naturally, weaves contextual B-roll cutaways, and levels voice loudness.',
    pacingBadge: '-14 LUFS • Clean Cadence',
    specLine: '16:9 / 9:16 • 24 fps • Auto Cutaways',
    accentColor: '#A855F7',
    glowRgba: 'rgba(168, 85, 247, 0.26)',
    screenshotSrc: '/studio-tweaks.png',
    timelineSteps: [
      '01. Silence & Breath Auto-Trim',
      '02. Contextual B-Roll Cutaways',
      '03. Broadcast Loudness (-14 LUFS)',
    ],
  },
]

export interface WorkflowStage {
  number: string
  tab: StudioTab
  headline: string
  description: string
  stageLabel: string
  stageMetric: string
  screenshotSrc: string
  screenshotAlt: string
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    number: '01',
    tab: 'Media',
    headline: 'Ingests & Locks Every Beat.',
    description:
      'Indexes camera motion, spoken dialogue, and music transients locally before making a single cut.',
    stageLabel: 'Media Ingest & Beat Grid',
    stageMetric: '±2 ms beat lock',
    screenshotSrc: '/studio-media.png',
    screenshotAlt: 'EDITZZ Media workspace indexing local video clips and soundtrack transients',
  },
  {
    number: '02',
    tab: 'Canvas',
    headline: 'Directs the Story Arc.',
    description:
      'Builds an intentional arc across 6 Creator Modes with cold-open hooks, aspect-ratio presets, and kinetic cues.',
    stageLabel: 'Canvas & Autonomous Director',
    stageMetric: '6 Creator Modes',
    screenshotSrc: '/studio-canvas.png',
    screenshotAlt: 'EDITZZ Canvas workspace with Creator Mode presets and Director Brief',
  },
  {
    number: '03',
    tab: 'Tweaks',
    headline: 'Refines Down to the Frame.',
    description:
      'Inspect and reorder clips, motion graphics, and sound effects on a clean multi-track beat timeline.',
    stageLabel: 'Tweaks & Multi-Track Sync',
    stageMetric: '4-track precision',
    screenshotSrc: '/studio-tweaks.png',
    screenshotAlt: 'EDITZZ Tweaks workspace showing timeline tracks and clip controls',
  },
  {
    number: '04',
    tab: 'Render',
    headline: 'Renders at Full GPU Speed.',
    description:
      'Compiles 4K masters directly on your GPU with hardware acceleration and loudness normalization—zero cloud uploads.',
    stageLabel: 'Local GPU Master Export',
    stageMetric: '0 MB uploaded',
    screenshotSrc: '/studio-render.png',
    screenshotAlt: 'EDITZZ Render workspace showing completed 4K60 master output',
  },
]
