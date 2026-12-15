export type StudioTab = 'Media' | 'Director' | 'Render'

export type CreatorModeId =
  | 'vlogs'
  | 'gaming'
  | 'travel'
  | 'commercial'
  | 'talking-head'

export interface CreatorMode {
  id: CreatorModeId
  title: string
  tagline: string
  specLine: string
  accent: 'violet' | 'cyan'
  timelineSteps: [string, string, string]
}

export const CREATOR_MODES: CreatorMode[] = [
  {
    id: 'vlogs',
    title: 'Vlogs',
    tagline: 'Hooks viewers in the first frame and locks B-roll onto every beat.',
    specLine: '16:9 4K • 60 fps • 118 BPM',
    accent: 'violet',
    timelineSteps: [
      '01. Peak-Motion Cold Open',
      '02. Beat-Locked B-Roll Cuts (118 BPM)',
      '03. Auto Voice-Over Ducking (-14 dB)',
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming & Montages',
    tagline: 'Detects highlight spikes and snaps velocity curves onto snare drops.',
    specLine: '16:9 1440p • 120 fps • 142 BPM',
    accent: 'cyan',
    timelineSteps: [
      '01. Highlight Transient Detection',
      '02. Velocity Speed-Ramp Curve',
      '03. Snare-Drop Flash & Impact FX',
    ],
  },
  {
    id: 'travel',
    title: 'Travel & Events',
    tagline: 'Chains directional whip cuts with rhythmic scene pacing.',
    specLine: '9:16 4K • 60 fps • 124 BPM',
    accent: 'violet',
    timelineSteps: [
      '01. Directional Whip & Match-Cuts',
      '02. Rhythmic Scene Pacing',
      '03. Smooth Cinematic Title Lockup',
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial',
    tagline: 'Holds clean hero shots with minimal kinetic callout overlays.',
    specLine: '16:9 ProRes • 60 fps • 108 BPM',
    accent: 'cyan',
    timelineSteps: [
      '01. Clean Hero Shot Hold',
      '02. Minimal Kinetic Callout Overlay',
      '03. Sharp Beat-Synced Outro',
    ],
  },
  {
    id: 'talking-head',
    title: 'Talking Head',
    tagline: 'Trims silences naturally, weaves B-roll, and levels voice loudness.',
    specLine: '16:9 Cinema • 24 fps • -14 LUFS',
    accent: 'violet',
    timelineSteps: [
      '01. Silence & Breath Auto-Trim',
      '02. Contextual B-Roll Cutaways',
      '03. Studio Loudness Leveling (-14 LUFS)',
    ],
  },
]

export interface WorkflowStage {
  number: string
  headline: string
  description: string
  stageLabel: string
  stageMetric: string
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    number: '01',
    headline: 'Understands Every Frame.',
    description:
      'Indexes camera motion, spoken dialogue, and music transients locally before making a single cut.',
    stageLabel: 'Frame & Beat Analysis',
    stageMetric: '±2 ms beat lock',
  },
  {
    number: '02',
    headline: 'Directs the Story Arc.',
    description:
      'Builds an intentional arc with cold-open hooks, J/L cuts, and kinetic motion graphics locked to the bar.',
    stageLabel: 'Autonomous Story Director',
    stageMetric: 'Native Motion GFX',
  },
  {
    number: '03',
    headline: 'Renders at Full Speed.',
    description:
      'Compiles directly on your GPU with hardware acceleration and loudness normalization—zero cloud uploads.',
    stageLabel: 'Local GPU Master Export',
    stageMetric: '0 MB uploaded',
  },
]
