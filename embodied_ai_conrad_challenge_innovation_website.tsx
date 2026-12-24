import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShieldCheck,
  Cpu,
  Eye,
  Brain,
  Activity,
  Camera,
  GitBranch,
  Orbit,
  Rocket,
  Users,
  TrendingUp,
  Layers,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  FileText,
  Sliders,
  Play,
  Pause,
  ChevronRight,
  Award,
  Globe,
  Zap,
  Lock,
  Compass,
  DollarSign,
  ExternalLink,
  X,
  Menu,
  Sun,
  Wrench,
  BatteryCharging,
  PanelTop,
  Crosshair,
  Palette,
  Video,
  Image as ImageIcon,
  Upload,
  Link2,
  EyeOff,
  Edit3,
  Copy,
  Check,
  Maximize2,
  Film,
  ArrowDown
} from 'lucide-react';

// ============================================================================
// EXACT 5-SWATCH ANDROMEDA GALAXY COLOR PALETTE (FROM REFERENCE IMAGE)
// 1. Void Midnight:      #050714 (Primary deep-space background)
// 2. Cosmic Navy:        #1B2340 (Elevated glassmorphic panels & glows)
// 3. Nebula Slate:       #6A717B (Technical borders, hairlines & muted metadata)
// 4. Astral Dusk Blue:   #313E5E (Interactive glass highlights & geometric square)
// 5. Galactic Core Cream:#CFCBBF (Monumental display type, solid accent bar & CTA)
// ============================================================================
const BRAND_PALETTE = [
  { name: 'Void Midnight', hex: '#050714', role: 'Primary Deep-Space Canvas & High-Contrast Text on Cream' },
  { name: 'Cosmic Navy', hex: '#1B2340', role: 'Frosted Glassmorphic Surface Panels & Atmospheric Depth' },
  { name: 'Nebula Slate', hex: '#6A717B', role: 'Architectural Hairline Borders, Reticles & Monospace Metadata' },
  { name: 'Astral Dusk Blue', hex: '#313E5E', role: 'Secondary Geometric Block, Active Controls & Nebula Backlight' },
  { name: 'Galactic Core Cream', hex: '#CFCBBF', role: 'Monumental Editorial Typography, Primary Geometric Block & CTAs' }
];

// ============================================================================
// EASY TOP-OF-FILE MEDIA CONFIGURATION (PASTE YOUR PERMANENT LINKS HERE!)
// Tip: Toggle "EDIT MEDIA" in the top bar to test local MP4s, photos, YouTube,
// or Bilibili links live, then click "SAVE CONFIG" to export this exact block!
// ============================================================================
const MEDIA_CONFIG = {
  // 1. Atmospheric Hero Silhouette & Orbital Satellite Parallax Photos
  heroBackdropUrl:
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=85',
  orbitalHudSatelliteUrl:
    'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1800&q=85',
  andromedaParallaxDividerUrl:
    'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=2000&q=85',

  // 2. Conrad Pitch Video & Lab Demo Video (Supports YouTube URL, Bilibili URL / BV ID, or .mp4)
  pitchVideoUrl: '', // e.g. 'https://www.youtube.com/watch?v=...' or 'BV1xx411c7mD' or '/pitch.mp4'
  pitchVideoTitle: '01. Conrad Challenge China Innovation Pitch Video (3–5 Min)',
  labDemoVideoUrl: '',
  labDemoVideoTitle: '02. HKU InfoBodied AI Lab — ALOHA Arm, Multimodal Sensors & ROS Inference',

  // 3. Team Story Portrait Frames (2 Dedicated Slots)
  teamPhotos: [
    {
      id: 'founders',
      title: 'Shanice & Tiffany — Team Embodied AI Portrait',
      caption: 'Co-founders bridging HKUST physics, VEX Robotics, and HKU InfoBodied AI Lab research.',
      imageUrl: ''
    },
    {
      id: 'hkulab',
      title: 'HKU InfoBodied AI Lab & VEX Robotics Action Shot',
      caption: 'Training master–puppet ALOHA robotic arms with EMG, EEG, eye-gaze, and OpenPI under Prof. Yang Yanchao.',
      imageUrl: ''
    }
  ],

  // 4. Prototype, Hardware & Presentation Slide Gallery (6 Pre-Labeled Slots)
  gallerySlots: [
    {
      id: 'slot-aloha',
      badge: 'ARTIFACT 01 • HARDWARE',
      title: 'ALOHA Master–Puppet Robotic Arm Setup',
      caption: 'Low-cost bimanual robotic arm platform controlled through ROS and fine-tuned via OpenPI.',
      imageUrl: ''
    },
    {
      id: 'slot-sensors',
      badge: 'ARTIFACT 02 • BIOSIGNALS',
      title: 'EMG, EEG & Eye-Gaze Multimodal Sensor Suite',
      caption: 'Synchronizing forearm muscle force intent, neural attention states, eye tracking, and RGB-D vision.',
      imageUrl: ''
    },
    {
      id: 'slot-rig',
      badge: 'ARTIFACT 03 • MICROGRAVITY RIG',
      title: 'Spinning-Platform Microgravity Testbed Schematic',
      caption: 'Centripetal acceleration platform (Fc = mω²r) approximating orbital drift on mock satellite hardware.',
      imageUrl: ''
    },
    {
      id: 'slot-roadmap',
      badge: 'SLIDE 01 • GO-TO-MARKET',
      title: '3-Stage Partnership & Commercialization Roadmap',
      caption: 'University Space Labs & Startups → Space-Tech Exhibitions & OEM Licensing → Space Agencies & Operators.',
      imageUrl: ''
    },
    {
      id: 'slot-alternatives',
      badge: 'SLIDE 02 • PROBLEM GAP',
      title: 'Existing Alternatives 3-Column Comparison Graphic',
      caption: 'Contrasting Astronaut Spacewalks (EVA risk), Teleoperated Arms (signal lag), and Satellite Replacement.',
      imageUrl: ''
    },
    {
      id: 'slot-flywheel',
      badge: 'SLIDE 03 • DEFENSIBILITY & MODEL',
      title: 'Innovation Flywheel & Software-First Business Model',
      caption: 'Multimodal Datasets → Embodied AI Encoders → Space Validation Moat & Annual Platform Licensing.',
      imageUrl: ''
    }
  ]
};

// Helper: Parse YouTube, Bilibili, or Direct MP4 video links
function parseVideoSource(rawInput) {
  if (!rawInput || !rawInput.trim()) return { type: 'empty', src: '' };
  const url = rawInput.trim();

  if (url.startsWith('blob:') || /\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { type: 'video', src: url };
  }
  if (/^BV[a-zA-Z0-9]+$/i.test(url)) {
    return {
      type: 'iframe',
      platform: 'Bilibili',
      src: `https://player.bilibili.com/player.html?bvid=${url}&high_quality=1&danmaku=0&autoplay=0`
    };
  }
  const biliMatch = url.match(/bilibili\.com\/video\/(BV[a-zA-Z0-9]+)/i);
  if (biliMatch) {
    return {
      type: 'iframe',
      platform: 'Bilibili',
      src: `https://player.bilibili.com/player.html?bvid=${biliMatch[1]}&high_quality=1&danmaku=0&autoplay=0`
    };
  }
  if (url.includes('player.bilibili.com')) {
    return { type: 'iframe', platform: 'Bilibili', src: url };
  }
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      type: 'iframe',
      platform: 'YouTube',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`
    };
  }
  return { type: 'iframe', platform: 'Embed', src: url };
}

// ============================================================================
// CUSTOM ARBITRARY FUTURISTIC / ORBITAL SCI-FI SVG GLYPHS & HUD SIGILS
// ============================================================================
const GlyphStarCompass = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
  </svg>
);

const GlyphRadarArc = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.3" strokeDasharray="14 6" />
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.3" strokeDasharray="6 4" />
    <path d="M12 3V7M12 17V21M3 12H7M17 12H21" stroke="currentColor" strokeWidth="1.3" />
    <rect x="10.5" y="10.5" width="3" height="3" fill="currentColor" />
  </svg>
);

const GlyphHexCluster = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <polygon points="12,2 19,6 19,14 12,18 5,14 5,6" stroke="currentColor" strokeWidth="1.4" />
    <polygon points="12,7 16,9.5 16,14.5 12,17 8,14.5 8,9.5" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1" />
    <path d="M12 18V23M5 14L2 16M19 14L22 16" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

const GlyphPulseSigil = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="2" y="2" width="20" height="20" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.1" />
    <path d="M3 12H7L9.5 6L12.5 18L15 10L17 12H21" stroke="currentColor" strokeWidth="1.5" />
    <rect x="19" y="4" width="2" height="2" fill="currentColor" />
  </svg>
);

const GlyphOrbitalVector = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-32 12 12)" stroke="currentColor" strokeWidth="1.4" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(32 12 12)" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
    <rect x="10.2" y="10.2" width="3.6" height="3.6" transform="rotate(45 12 12)" fill="currentColor" />
  </svg>
);

const GlyphTelemetryGate = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4 8V4H8M16 4H20V8M20 16V20H16M8 20H4V16" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.3" />
    <path d="M12 6V8M12 16V18M6 12H8M16 12H18" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const GlyphChevronMatrix = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4 6L10 12L4 18" stroke="currentColor" strokeWidth="1.6" />
    <path d="M11 6L17 12L11 18" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
    <rect x="19" y="10.5" width="3" height="3" fill="currentColor" />
  </svg>
);

// Custom Arbitrary Sensor & Task Glyphs for VLAM Pipeline
const GlyphSensorVision = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="5" width="18" height="14" stroke="currentColor" strokeWidth="1.4" />
    <polygon points="12,7.5 16.5,12 12,16.5 7.5,12" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" />
  </svg>
);

const GlyphSensorGaze = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M2 12C5.2 7 8.5 5 12 5C15.5 5 18.8 7 22 12C18.8 17 15.5 19 12 19C8.5 19 5.2 17 2 12Z" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 2" />
    <path d="M12 2V4M12 20V22M2 12H4M20 12H22" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const GlyphSensorTrajectory = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4 19L9 10L16 13L20 5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="2.5" y="17.5" width="3" height="3" fill="currentColor" />
    <rect x="7.5" y="8.5" width="3" height="3" stroke="currentColor" strokeWidth="1.2" fill="#050714" />
    <rect x="14.5" y="11.5" width="3" height="3" stroke="currentColor" strokeWidth="1.2" fill="#050714" />
    <polygon points="20,2.5 22.5,6.5 17.5,6.5" fill="currentColor" />
  </svg>
);

const GlyphSensorEMG = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M2 13H6L8 5L11 20L14 8L16.5 15L18.5 13H22" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="4" cy="6" r="1.3" fill="currentColor" />
    <circle cx="20" cy="18" r="1.3" fill="currentColor" />
  </svg>
);

const GlyphSensorEEG = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.3" strokeDasharray="5 3" />
    <circle cx="12" cy="7" r="1.6" fill="currentColor" />
    <circle cx="7.5" cy="14.5" r="1.6" fill="currentColor" />
    <circle cx="16.5" cy="14.5" r="1.6" fill="currentColor" />
    <path d="M12 7L7.5 14.5H16.5L12 7Z" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

// Reusable Subtle HUD Corner Ticks for Glassmorphic Panels
const HudCornerTicks = () => (
  <>
    <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#CFCBBF]/55" />
    <span className="pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#CFCBBF]/55" />
    <span className="pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#CFCBBF]/55" />
    <span className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#CFCBBF]/55" />
  </>
);

// Reusable Section Eyebrow with Arbitrary Glyph + Schematic Rule Line
const SectionEyebrow = ({ glyph: GlyphComp = GlyphRadarArc, code, rightTag }) => (
  <div className="flex items-center gap-3 w-full mb-1.5">
    <span className="w-6 h-6 bg-[#1B2340]/80 border border-[#CFCBBF]/45 flex items-center justify-center text-[#CFCBBF] shrink-0">
      <GlyphComp className="w-3.5 h-3.5" />
    </span>
    <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#CFCBBF]/90 shrink-0">
      {code}
    </span>
    <span className="h-[1px] flex-1 bg-gradient-to-r from-[#6A717B]/55 via-[#6A717B]/20 to-transparent" />
    {rightTag && (
      <span className="hidden sm:inline-block font-tech text-[10px] tracking-[0.22em] uppercase text-[#6A717B] shrink-0">
        {rightTag}
      </span>
    )}
  </div>
);

// ============================================================================
// CUSTOM GEOMETRIC EMBLEM & WORDMARK (ANDROMEDA PALETTE: #CFCBBF & #313E5E)
// ============================================================================
const EmbodiedAIEmblem = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Outer Architectural Frame */}
    <rect x="8" y="8" width="84" height="84" stroke="#6A717B" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Inclined Andromeda Orbital Ellipse */}
    <ellipse
      cx="50"
      cy="50"
      rx="40"
      ry="19"
      transform="rotate(-28 50 50)"
      stroke="#CFCBBF"
      strokeWidth="2.8"
      strokeDasharray="175 20"
    />
    {/* Astral Dusk Secondary Orbit */}
    <circle cx="50" cy="50" r="29" stroke="#313E5E" strokeWidth="1.8" strokeDasharray="4 4" />
    {/* Precision Bimanual ALOHA Gripper Jaws */}
    <path d="M37 31 C28 38, 28 53, 37 60" stroke="#CFCBBF" strokeWidth="3.5" strokeLinecap="square" />
    <path d="M63 31 C72 38, 72 53, 63 60" stroke="#CFCBBF" strokeWidth="3.5" strokeLinecap="square" />
    {/* Gripper Stem */}
    <path d="M50 65 L50 80" stroke="#6A717B" strokeWidth="3.5" />
    <path d="M40 61 L50 66 L60 61" stroke="#CFCBBF" strokeWidth="2.5" />
    {/* Multimodal EMG/EEG Pulse */}
    <path
      d="M34 46 L42 46 L45 37 L50 55 L55 41 L58 46 L66 46"
      stroke="#CFCBBF"
      strokeWidth="2.2"
      strokeLinejoin="miter"
    />
    {/* Galactic Core Node */}
    <rect x="78" y="27" width="7" height="7" fill="#CFCBBF" />
  </svg>
);

// Arbitrary Star-Crosshair Divider matching bottom-center of Hero anchor bar
const FourDotCrosshair = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className}>
    <path d="M14 1V8M14 20V27M1 14H8M20 14H27" stroke="#CFCBBF" strokeWidth="1.4" />
    <polygon points="14,8.5 19.5,14 14,19.5 8.5,14" stroke="#CFCBBF" strokeWidth="1.3" />
    <rect x="12.5" y="12.5" width="3" height="3" fill="#CFCBBF" />
    <rect x="3" y="3" width="2" height="2" fill="#6A717B" />
    <rect x="23" y="3" width="2" height="2" fill="#6A717B" />
    <rect x="3" y="23" width="2" height="2" fill="#6A717B" />
    <rect x="23" y="23" width="2" height="2" fill="#6A717B" />
  </svg>
);

// ============================================================================
// DATA CONSTANTS: 5 MULTIMODAL STREAMS, TASKS, 10 VERBATIM BRIEF SECTIONS
// ============================================================================
const DATA_STREAMS = [
  {
    id: 'vision',
    code: 'STR-01 // VIS',
    name: 'Camera Vision',
    short: 'RGB-D Workspace Stream',
    icon: GlyphSensorVision,
    tokenType: 'Visual Patch Tokens (ViT)',
    role: 'Captures real-time workspace geometry, satellite panel connectors, tool pose, and harsh orbital shadow/glare dynamics.',
    benefit: 'Moves past 2D camera blind spots when cross-attended with human gaze and physiological intent encoders.'
  },
  {
    id: 'gaze',
    code: 'STR-02 // GAZ',
    name: 'Eye Gaze Tracking',
    short: 'Operator Visual Attention',
    icon: GlyphSensorGaze,
    tokenType: 'Spatial Saliency Tokens',
    role: 'Records exact fixation coordinates via an eye tracker while the operator teleoperates the master–puppet arm.',
    benefit: 'Shows what the human operator focuses on—filtering out solar reflections, shadows, and floating background clutter.'
  },
  {
    id: 'trajectory',
    code: 'STR-03 // KIN',
    name: 'Robotic Trajectories',
    short: 'Master–Puppet Kinematics',
    icon: GlyphSensorTrajectory,
    tokenType: '6-DoF Joint & Gripper Tokens',
    role: 'Logs continuous bimanual joint angles, velocities, and gripper states on the ALOHA arm controlled through ROS.',
    benefit: 'Provides smooth, collision-aware motion priors fine-tuned within the open-source OpenPI VLAM framework.'
  },
  {
    id: 'emg',
    code: 'STR-04 // EMG',
    name: 'EMG Muscle Signals',
    short: 'Electromyography Force Intent',
    icon: GlyphSensorEMG,
    tokenType: 'Force & Compliance Intent Tokens',
    role: 'Measures forearm muscle electrical activation to reveal the force, stiffness, and physical intent behind a movement.',
    benefit: 'Enables delicate compliant insertion on fragile avionics pins and firm torque control on propellant valves.'
  },
  {
    id: 'eeg',
    code: 'STR-05 // EEG',
    name: 'EEG Brain Activity',
    short: 'Electroencephalography Focus',
    icon: GlyphSensorEEG,
    tokenType: 'Neural Attention & Caution Tokens',
    role: 'Captures non-invasive scalp brain activity via an EEG cap during demonstration trials and high-precision handovers.',
    benefit: 'Adds cognitive focus context so the VLAM interprets human intent and caution rather than blindly copying motion.'
  }
];

const SATELLITE_TASKS = [
  {
    id: 'electrical',
    code: 'TASK-A',
    title: 'Replace Electrical Components',
    prompt: '"replace the electrical component"',
    icon: GlyphHexCluster,
    benefit: 'EMG force tokens prevent bent avionics pins while eye-gaze saliency locks onto recessed connectors despite glare.',
    impact: 'Reduces multi-hour high-radiation EVA exposure for routine module swaps.'
  },
  {
    id: 'refuel',
    code: 'TASK-B',
    title: 'Autonomous Satellite Refuelling',
    prompt: '"add fuel to the satellite propellant port"',
    icon: GlyphTelemetryGate,
    benefit: 'Addresses the single largest projected in-orbit servicing revenue segment ($1.2B Novaspace 10-yr forecast).',
    impact: 'Eliminates Earth-to-orbit teleoperation lag risks during toxic propellant coupling.'
  },
  {
    id: 'tools',
    code: 'TASK-C',
    title: 'Grasp & Handover Servicing Tools',
    prompt: '"identify and grasp the maintenance tool"',
    icon: GlyphOrbitalVector,
    benefit: 'Directly adapts our HKU InfoBodied AI Lab medical instrument delivery workflow into microgravity maintenance.',
    impact: 'Prevents dropped or untethered tools from becoming 15 km/s orbital debris.'
  },
  {
    id: 'solar',
    code: 'TASK-D',
    title: 'Place & Seat Solar Panels',
    prompt: '"place and align the solar panel assembly"',
    icon: GlyphStarCompass,
    benefit: 'Fuses trajectory priors with EEG/gaze focus tokens to handle specular solar-cell reflections that blind 2D vision.',
    impact: 'Extends satellite operational lifespans and lowers operator replacement capex.'
  }
];

const FULL_BRIEF_SECTIONS = [
  {
    num: '01',
    title: 'Elevator Pitch',
    words: '150 Words',
    content: `Spacewalking, or extravehicular activity (EVA), exposes astronauts to harsh radiation and high physical risk while tens of thousands of active satellites and hundreds of millions of debris fragments crowd orbit at up to 15 kilometres per second. We plan to solve this by creating a multimodal vision-language-action model for robotic arms that can move past 2D camera blind spots and constant manual teleoperation, adapting autonomously to glare, shadows, and unfamiliar spacecraft hardware. This reduces astronauts' risk for private and public space exploration organisations such as NASA and CASC, extending to scaled station and constellation operations. We aim to create a safer environment for astronauts to clean space debris and repair satellites. The market is still in early-stage growth: on-orbit servicing is worth around $3.18 billion in 2026, with expected rapid growth.`
  },
  {
    num: '02',
    title: 'Team',
    words: '150 Words',
    content: `Shanice and Tiffany built their foundation in terrestrial robotics through VEX Robotics and interning at HKU's InfoBodied AI lab under Professor Yang Yanchao, where they trained ALOHA robotic arms with multimodalities for autonomous tasks. Space became their focus when physics lessons on radiation effects on humans coincided with major spaceflight headlines—including Hong Kong's first astronaut, Lai Ka Ying—making spacewalk risks and orbital waste feel immediate and real. Unlike Earth settings where people can easily step in or reset a scene, spacewalks expose astronauts to radiation and physical hazards while crowded orbits turn failed satellites into long-term debris. Rather than claiming a flight-ready satellite today, the team is bridging classroom physics, Shanice's HKUST physics coursework, and multimodal manipulation from their HKU lab work to tackle a high-stakes problem where autonomous robotic arms can protect astronauts and support sustainable orbital maintenance.`
  },
  {
    num: '03',
    title: 'Opportunity',
    words: '300 Words',
    content: `The innovation addresses a growing problem in space operations: satellites need repair and servicing, but current methods are risky, costly, and wasteful. Today, maintenance often depends on astronauts performing extravehicular activities, or on robotic arms that need continuous human control. Astronauts working outside the spacecraft face harmful radiation, physical strain, and the dangers of microgravity. Teleoperated robots reduce some of this risk, but they are limited by communication delays and the operator's constant attention.\n\nA second pain point is waste. When a satellite fails or runs out of fuel, it is often replaced instead of repaired. This increases manufacturing and launch demand and can add to space debris. As more satellites enter orbit, the need for safe, efficient maintenance will grow. Market forecasts reflect this: one projects in-orbit servicing growing from USD 2.4 billion in 2026 to USD 9.8 billion by 2036, while another expects satellite refuelling to be the largest segment of in-orbit services revenue over the next decade.\n\nOur innovation addresses these issues with an autonomous robotic assistant built on embodied AI, multimodal robotic learning, and a Vision-Language-Action Model. By learning from vision, eye gaze, robotic trajectories, EMG, and EEG, the system aims to understand human intent and carry out tasks such as grasping tools, replacing electrical components, adding fuel, and placing solar panels. This could let robots take over repetitive and hazardous work while astronauts stay inside the spacecraft and focus on higher-level decisions.\n\nThe opportunity is therefore twofold. It improves astronaut safety by reducing radiation exposure, and it supports sustainable space operations by making satellite repair and reuse more practical. It also offers satellite operators a way to lower costs and extend satellite lifespans.`
  },
  {
    num: '04',
    title: 'Innovation',
    words: '750 Words',
    content: `Our innovation is an autonomous robotic assistant for satellite maintenance, built on embodied AI, multimodal robotic learning, and a Vision-Language-Action Model (VLAM). Embodied AI places the intelligence inside a physical robot that perceives and acts in the real world. The system learns from human demonstration. An operator first teleoperates a master–puppet robotic arm pair to perform a task, such as grasping a tool or placing a component. During each demonstration, we record five data streams: camera vision, eye gaze tracked by an eye tracker, robotic trajectories, electromyography (EMG) measuring muscle force and intent, and electroencephalography (EEG) measuring brain activity.\n\nSeparate encoders convert each stream into tokens, which are compact numerical representations. Transformers fuse these tokens, and the VLAM combines them with a text instruction, such as "replace the electrical component," to predict the arm's next trajectory. The arm executes it, and the cycle repeats as new observations arrive. The hardware is the low-cost ALOHA robotic arm, controlled through the Robot Operating System (ROS). Models are fine-tuned using OpenPI, an open-source framework. To approximate space conditions, the arm will be mounted on a spinning platform. Its angular velocity and centripetal force simulate a microgravity-like environment.\n\nWhat is new is how the system learns. Most existing VLAMs are trained only on robotic data, which teaches the robot how to move but not what the human operator intends. Our system also learns from physiological and attention signals. EMG reveals the force and intent behind a movement, EEG adds information about brain activity, and eye gaze shows what the operator is focusing on. Combining these with vision lets the robot interpret human intent rather than simply copy motion. We also apply this approach to a new setting: the same multimodal framework is being adapted from medical assistance to hazardous satellite maintenance in space.\n\nThe innovation addresses a clear pain point. Satellite repair, component replacement, refuelling, and solar-panel installation often depend on astronauts working outside the spacecraft. These tasks expose them to harmful radiation, physical strain, and the risks of working in microgravity. As more satellites enter orbit, the demand for maintenance will grow. Teleoperated robots help, but they need constant human control and are affected by communication delays. Replacing a satellite instead of repairing it wastes resources and can add to space debris. Our assistant aims to take over repetitive, hazardous tasks so that astronauts can remain inside the spacecraft and focus on higher-level decisions.\n\nThe impact is both qualitative and quantitative. For individual users, the expected benefits are less radiation exposure for astronauts, less fatigue and lower workload, faster and cheaper repairs for satellite operators, and more reliable satellite operation. For humankind, repairing and refuelling satellites instead of replacing them supports the sustainable use of orbit. It reduces unnecessary manufacturing and launches, and it limits avoidable space debris. It also makes space missions safer and more resilient.\n\nWe have not yet run trials for this application, so we define our quantitative targets as proposed metrics: task success rate, trajectory accuracy under different distraction levels, repair completion time, reduction in astronaut spacewalk hours for routine servicing, and proportion of tasks completed without human intervention. We will measure these through controlled tests on the spinning platform.\n\nThe new aspects can be protected in layers. The multimodal fusion method, which combines EMG, EEG, gaze, and vision encoders to predict trajectories, could be patented if it proves novel. The datasets, trained model weights, and encoder configurations would be kept as trade secrets. The software code and documentation would be covered by copyright. Beyond legal protection, the innovation would become competitively defensible through accumulated multimodal data, space-simulation validation, and partnerships with research institutes and servicing companies. These assets take time to build and would be hard for competitors to reproduce quickly.`
  },
  {
    num: '05',
    title: 'Validation / Progress',
    words: '450 Words',
    content: `This project is at the concept and early planning stage, and we have not yet run trials for the satellite-maintenance application. Our foundation is an earlier medical-robotics research project at the HKU InfoBodied AI Lab, where we trained a robotic arm to assist with picking and placing tasks. That project gave us hands-on experience with the full multimodal learning workflow: running ROS, teleoperating master–puppet arms, placing EMG sensors, fitting an EEG cap, calibrating an eye tracker, fine-tuning models with OpenPI, and running inference. It also taught us that consistent sensor contact, regular robot recalibration, and a standardised procedure for each trial are essential for dependable data collection.\n\nBuilding on this, we have reviewed prior work on robotic instrument delivery, human–robot handover, and vision-language-action models for robotic assistants. We found that most VLAMs are trained only on robotic data and do not use human physiological signals. We then defined the space application, which is autonomous satellite maintenance to reduce astronaut radiation exposure. We identified target tasks: replacing electrical components, adding fuel, grasping tools, and placing solar panels.\n\nWe will validate the innovation in four stages. First, we will train a baseline VLAM on robotic trajectory data alone, using teleoperated demonstrations with the ALOHA robotic arm. Second, we will add EMG, EEG, and eye-gaze data, individually and in combination, to test whether they improve trajectory accuracy compared with the baseline. Third, we will evaluate the models in varied positions, with repeated trials and different distraction levels. Finally, we will mount the arm on a spinning platform. Its angular velocity and centripetal force will simulate a microgravity-like environment, and we will test space-relevant tasks using mock-up satellite parts.\n\nWe will judge validation by task success rate, trajectory accuracy, repair completion time, performance under distraction, and the share of tasks completed without human intervention. Our immediate next steps are to finalise the task list, design the mock-up components and spinning platform with safety limits, set up the hardware and software, and collect space-task demonstrations. We will then train and evaluate the models, refine them based on error analysis, and seek feedback from mentors and space-technology experts. We will report only what our own trials demonstrate.`
  },
  {
    num: '06',
    title: 'Market',
    words: '300 Words',
    content: `Our customers are organisations that build, operate, or service satellites, including commercial satellite operators, space agencies, aerospace manufacturers, and in-orbit servicing companies. University space laboratories and research institutes are likely early adopters. Their priorities are reliability, safety, lower repair costs, longer satellite lifespans, and less dependence on risky human spacewalks. They also need technology that meets strict space-safety standards.\n\nThe opportunity is large and growing, although estimates vary by research firm. One forecast values the in-orbit servicing market at USD 2.4 billion in 2026, rising to USD 9.8 billion by 2036, a 15.1% compound annual growth rate. Another values on-orbit satellite servicing at USD 3.1 billion in 2026, reaching USD 6.7 billion by 2033. Novaspace projects about USD 3 billion in cumulative in-orbit services revenue over the next decade, with satellite refuelling the largest segment at USD 1.2 billion. The spread of estimates suggests an early-stage market, and our software would target its robotic-autonomy portion.\n\nThe customer and the payer are usually the same: the satellite operator or servicing company. For government or crewed missions, the buyer may be a space agency funded by public budgets. Engineering teams, procurement departments, and insurers all influence purchasing decisions, so safety evidence matters throughout the sales process.\n\nThe industry ecosystem includes satellite manufacturers and operators, launch providers, in-orbit servicing companies, robotics and AI suppliers, space agencies, regulators, and insurers. Companies such as Orbit Fab, which focuses on refuelling, show growing activity in servicing. We would position ourselves as a specialist provider of AI software and robotic skills. Rather than building spacecraft, we would supply an intelligent control layer that learns from human demonstration and works with existing robotic arms and servicing platforms. This lets us partner with established players instead of competing with them directly.`
  },
  {
    num: '07',
    title: 'Competition',
    words: '300 Words',
    content: `Our innovation competes with several approaches to satellite maintenance. The traditional alternatives are astronaut spacewalks and ground-controlled teleoperated robotic arms. Commercial in-orbit servicing companies are also emerging. They include Orbit Fab, which focuses on satellite refuelling, and Infinite Orbits, which offers life-extension services. Other players, such as Northrop Grumman, Astroscale, and GITAI, work on servicing vehicles, debris removal, and space robotic arms. Most of these competitors provide hardware platforms or a specific service, such as docking, refuelling, or arm manipulation. Our innovation is different. It is an AI control layer that learns from multimodal human demonstration, using vision, eye gaze, EMG, and EEG. It could work with other companies' robotic arms rather than replace them, so we can act as a partner as well as a competitor.\n\nOur main advantages come from this approach. The system aims to interpret human intent, not just copy motion, which should help it adapt to varied tasks. It reduces reliance on continuous teleoperation, which is affected by communication delay. It also uses open-source foundations and a low-cost robotic arm, which lowers development costs. Finally, it supports safer work and sustainable repair and reuse by reducing astronaut radiation exposure and avoidable space debris.\n\nThere are also clear disadvantages. The space application has not yet been tested, so its performance is unproven, and it needs extensive validation before it can be trusted in safety-critical missions. EMG and EEG sensors are sensitive to contact quality and need careful calibration. Established competitors have flight heritage, funding, and customer trust that we lack.\n\nWe position the innovation as the intelligent, human-aware control layer for safer, autonomous satellite maintenance. It is a software-first solution that complements existing servicing hardware. We would start with research and pilot partners before moving to commercial missions.`
  },
  {
    num: '08',
    title: 'Go-To-Market',
    words: '150 Words',
    content: `We will use a staged, partnership-led strategy. Because space customers need strong evidence of safety, we will first build credibility through ground-based demonstrations, research publications, and competitions, showing our system performing servicing tasks in a microgravity-like simulation.\n\nOur best initial customers are university space laboratories, research institutes, and space-technology startups. These groups can run pilot studies, give feedback, and co-develop validation tests. Satellite-servicing companies and robotic-arm manufacturers are the next target.\n\nOur main business model is licensing and strategic partnership, not direct hardware sales. We would provide the AI control software and trained robotic skills for integration into other companies' platforms. This avoids the high cost of building spacecraft and fits the market, where established players already hold flight experience and customer trust.\n\nOver time, we would offer customised training, simulation support, and software updates, then move toward in-orbit demonstrations with agency or industry partners.`
  },
  {
    num: '09',
    title: 'Business Model',
    words: '300 Words',
    content: `Our model is software-first, with revenue from licensing and services instead of hardware sales. The project is at the concept stage, so the figures and structure below are planning assumptions that we will refine through pilot work. Revenue would come from four sources: annual software licences for the AI control layer, task-specific skill packages (such as tool handling, component replacement, refuelling, and solar-panel installation), paid pilot and integration services, and early funding from research partnerships and grants.\n\nOur main costs are development and delivery. Engineering and research staff are the highest cost. We also pay for data collection, including operator time for teleoperated demonstrations and sensors such as cameras, eye trackers, EMG, and EEG. Other costs include GPU compute to train and fine-tune the VLAM, simulation and spinning-platform testing, and safety validation, documentation, and support needed to meet space-industry standards.\n\nOur unit of sale is one annual deployment licence for a single robotic platform. We plan to price it at a premium to reflect the safety-critical use, with separate fees for each additional skill package and for integration services. Pilot customers would receive discounted rates in return for feedback and test data.\n\nThe marginal cost of delivering one unit is low, because software is cheap to reproduce. The real per-customer costs are integration engineering, task-specific data collection and fine-tuning, validation testing, and ongoing support. As we build reusable pretrained models, this per-customer effort should shrink, so margins should improve as more customers join.`
  },
  {
    num: '10',
    title: 'Fundraising',
    words: '150 Words',
    content: `We estimate needing about HK$3–5 million over the first two years. This is a planning figure that we will refine as the project develops. Roughly 45% would fund engineering and research staff, 20% would cover sensors, robotic hardware, and the spinning-platform test rig, 15% GPU compute for training the VLAM, 10% safety validation and testing, and 10% rollout, including pilot support and documentation.\n\nWe will pursue several sources. University and competition funding supports early prototyping at low risk. Government innovation and technology grants, such as Hong Kong programmes, suit research-stage work. Space-agency and industry research partnerships bring funding, test access, and credibility. Later, seed investors focused on deep tech, robotics, and space can fund commercial rollout once pilots show results.`
  }
];

const COMPETITORS = [
  {
    name: 'Team Embodied AI — VLAM (Ours)',
    focus: 'Software-First Multimodal AI Control Layer',
    latency: 'High Autonomy (Reduces Earth-lag reliance)',
    intent: '5-Stream (Vision + Gaze + Trajectory + EMG + EEG)',
    partnerMode: 'Complements & licenses to existing arm OEMs',
    limitation: 'Concept stage; unproven in orbit; EMG/EEG contact sensitivity',
    highlight: true
  },
  {
    name: 'Astronaut Spacewalks (EVA)',
    focus: 'Direct Human Extravehicular Servicing',
    latency: 'Zero latency (On-site astronaut)',
    intent: 'Native human judgment & dexterity',
    partnerMode: 'Severe crew radiation & microgravity hazard',
    limitation: 'High radiation dose, physical fatigue, strict EVA hour limits'
  },
  {
    name: 'Ground Teleoperated Arms',
    focus: 'Continuous Manual Remote Control',
    latency: 'Multi-second Earth-to-orbit signal delay',
    intent: 'Direct manual steering only',
    partnerMode: 'Demands 100% continuous operator attention',
    limitation: 'Vulnerable to communication lag & 2D camera blind spots'
  },
  {
    name: 'Orbit Fab / Infinite Orbits',
    focus: 'Refuelling & Life-Extension Servicing Hardware',
    latency: 'Specialized docking automation',
    intent: 'Task-specific mission sensors',
    partnerMode: 'Prospective integration partner for VLAM skill packages',
    limitation: 'Hardware-intensive; specialized to docking/propellant interfaces'
  },
  {
    name: 'Northrop Grumman / Astroscale / GITAI',
    focus: 'Servicing Vehicles, Debris Removal & Space Arms',
    latency: 'Semi-autonomous + supervisory control',
    intent: 'Robotic kinematic/vision data (No human biosignals)',
    partnerMode: 'Established flight heritage platforms we can augment',
    limitation: 'High spacecraft capex; motion-only robotic training data'
  }
];

const FUNDRAISING_ITEMS = [
  { label: 'Engineering & Research Staff', pct: 45, hkd: 'HK$1.35M – 2.25M', swatch: '#CFCBBF' },
  { label: 'Sensors, ALOHA Arm & Spinning Rig', pct: 20, hkd: 'HK$0.60M – 1.00M', swatch: '#8E97A4' },
  { label: 'GPU Compute (VLAM & OpenPI Training)', pct: 15, hkd: 'HK$0.45M – 0.75M', swatch: '#6A717B' },
  { label: 'Safety Validation & Distraction Testing', pct: 10, hkd: 'HK$0.30M – 0.50M', swatch: '#47577D' },
  { label: 'Rollout, Pilot Support & Documentation', pct: 10, hkd: 'HK$0.30M – 0.50M', swatch: '#313E5E' }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [activeStream, setActiveStream] = useState(DATA_STREAMS[0]);
  const [activeTask, setActiveTask] = useState(SATELLITE_TASKS[0]);
  const [isSpinning, setIsSpinning] = useState(true);
  const [rpmLevel, setRpmLevel] = useState(18);
  const [glareLevel, setGlareLevel] = useState(68);
  const [activeValidationStage, setActiveValidationStage] = useState(0);

  // Modals & Drawers
  const [briefDrawerOpen, setBriefDrawerOpen] = useState(false);
  const [briefTab, setBriefTab] = useState('sections'); // 'sections' | 'references'
  const [brandModalOpen, setBrandModalOpen] = useState(false);
  const [copiedHex, setCopiedHex] = useState('');
  const [attachmentModal, setAttachmentModal] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [noindexEnabled, setNoindexEnabled] = useState(true);

  // Parallax & Media Studio State
  const [scrollY, setScrollY] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const midParallaxRef = useRef(null);
  const [midBannerOffset, setMidBannerOffset] = useState(0);

  const [editMediaMode, setEditMediaMode] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [showHeroCustomizer, setShowHeroCustomizer] = useState(false);

  // Customizable Media URLs
  const [heroBackdropImg, setHeroBackdropImg] = useState(MEDIA_CONFIG.heroBackdropUrl);
  const [hudSatImg, setHudSatImg] = useState(MEDIA_CONFIG.orbitalHudSatelliteUrl);
  const [dividerGalaxyImg, setDividerGalaxyImg] = useState(MEDIA_CONFIG.andromedaParallaxDividerUrl);

  const [activeVideoTab, setActiveVideoTab] = useState('pitch');
  const [pitchVideoUrl, setPitchVideoUrl] = useState(MEDIA_CONFIG.pitchVideoUrl);
  const [pitchVideoInput, setPitchVideoInput] = useState(MEDIA_CONFIG.pitchVideoUrl);
  const [labVideoUrl, setLabVideoUrl] = useState(MEDIA_CONFIG.labDemoVideoUrl);
  const [labVideoInput, setLabVideoInput] = useState(MEDIA_CONFIG.labDemoVideoUrl);

  const [teamPhotos, setTeamPhotos] = useState(MEDIA_CONFIG.teamPhotos);
  const [gallerySlots, setGallerySlots] = useState(MEDIA_CONFIG.gallerySlots);
  const [editingSlotId, setEditingSlotId] = useState(null);
  const [tempUrlInput, setTempUrlInput] = useState('');

  // Deterministic Starfield Coordinates for Andromeda Deep-Space Atmosphere
  const starParticles = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: i % 5 === 0 ? 2.4 : i % 2 === 0 ? 1.5 : 1,
        opacity: i % 4 === 0 ? 0.75 : 0.35
      })),
    []
  );

  // Scroll & Cursor Parallax Tracking
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sy = window.scrollY || 0;
          setScrollY(sy);
          if (midParallaxRef.current) {
            const rect = midParallaxRef.current.getBoundingClientRect();
            const viewportCenter = window.innerHeight / 2;
            const elementCenter = rect.top + rect.height / 2;
            setMidBannerOffset((elementCenter - viewportCenter) * 0.25);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({ x: nx, y: ny });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  // Conrad Requirement 4: Search Engine noindex privacy control
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.content = noindexEnabled ? 'noindex, nofollow' : 'index, follow';
  }, [noindexEnabled]);

  // Media Upload Helpers
  const handleLocalVideoUpload = (e, target) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    if (target === 'pitch') {
      setPitchVideoUrl(objectUrl);
      setPitchVideoInput(`${file.name} (Local MP4 Preview)`);
    } else {
      setLabVideoUrl(objectUrl);
      setLabVideoInput(`${file.name} (Local MP4 Preview)`);
    }
  };

  const handleImageFileSelect = (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    callback(objectUrl);
  };

  const handleTeamPhotoUpdate = (id, updates) => {
    setTeamPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const handleGallerySlotUpdate = (id, updates) => {
    setGallerySlots((prev) => prev.map((g) => (g.id === id ? { ...g, ...updates } : g)));
  };

  // Exportable MEDIA_CONFIG generator
  const generatedConfigCode = useMemo(() => {
    const cleanUrl = (u) =>
      u && u.startsWith('blob:') ? '/* Replace local preview with hosted URL */ ""' : JSON.stringify(u || '');
    return `const MEDIA_CONFIG = {
  heroBackdropUrl: ${cleanUrl(heroBackdropImg)},
  orbitalHudSatelliteUrl: ${cleanUrl(hudSatImg)},
  andromedaParallaxDividerUrl: ${cleanUrl(dividerGalaxyImg)},
  pitchVideoUrl: ${cleanUrl(pitchVideoUrl)},
  pitchVideoTitle: ${JSON.stringify(MEDIA_CONFIG.pitchVideoTitle)},
  labDemoVideoUrl: ${cleanUrl(labVideoUrl)},
  labDemoVideoTitle: ${JSON.stringify(MEDIA_CONFIG.labDemoVideoTitle)},
  teamPhotos: ${JSON.stringify(
    teamPhotos.map((p) => ({ ...p, imageUrl: p.imageUrl?.startsWith('blob:') ? '' : p.imageUrl })),
    null,
    4
  )},
  gallerySlots: ${JSON.stringify(
    gallerySlots.map((g) => ({ ...g, imageUrl: g.imageUrl?.startsWith('blob:') ? '' : g.imageUrl })),
    null,
    4
  )}
};`;
  }, [heroBackdropImg, hudSatImg, dividerGalaxyImg, pitchVideoUrl, labVideoUrl, teamPhotos, gallerySlots]);

  const copyConfigToClipboard = () => {
    navigator.clipboard?.writeText(generatedConfigCode);
    setCopiedConfig(true);
    setTimeout(() => setCopiedConfig(false), 2400);
  };

  const copySwatchHex = (hex) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 1800);
  };

  // Simulated Ablation Telemetry Hypothesis (Pre-Trial Target Illustration)
  const simulatedMetrics = useMemo(() => {
    const baselineAcc = Math.max(36, Math.round(90 - glareLevel * 0.52 - (rpmLevel - 10) * 0.42));
    const multimodalAcc = Math.max(77, Math.round(96 - glareLevel * 0.13 - (rpmLevel - 10) * 0.15));
    const centripetalG = ((rpmLevel / 30) * 0.85).toFixed(2);
    return { baselineAcc, multimodalAcc, delta: multimodalAcc - baselineAcc, centripetalG };
  }, [glareLevel, rpmLevel]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentVideoRaw = activeVideoTab === 'pitch' ? pitchVideoUrl : labVideoUrl;
  const parsedVideo = useMemo(() => parseVideoSource(currentVideoRaw), [currentVideoRaw]);

  return (
    <div className="min-h-screen bg-[#050714] text-[#EFECE4] font-exo selection:bg-[#CFCBBF] selection:text-[#050714] relative overflow-x-hidden">
      {/* =====================================================================
          INJECTED GOOGLE FONTS: ORBITRON, MICHROMA, EXO 2 & SHARE TECH MONO
      ===================================================================== */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Michroma&family=Orbitron:wght@500;700;800;900&family=Share+Tech+Mono&display=swap');
        .font-orbitron { font-family: 'Orbitron', 'Michroma', sans-serif; }
        .font-michroma { font-family: 'Michroma', 'Orbitron', sans-serif; }
        .font-exo { font-family: 'Exo 2', sans-serif; }
        .font-tech { font-family: 'Share Tech Mono', monospace; }
      `}</style>

      {/* =====================================================================
          FIXED ANDROMEDA GALAXY ATMOSPHERIC BACKGROUND & STARFIELD PARALLAX
      ===================================================================== */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Deep Cosmic Navy & Astral Dusk Atmospheric Clouds + Warm Galactic Core */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translate3d(${mouseOffset.x * -14}px, ${-scrollY * 0.06 + mouseOffset.y * -12}px, 0)`
          }}
        >
          <div className="absolute -top-36 left-1/4 w-[48rem] h-[34rem] rounded-full bg-[#1B2340]/65 blur-[150px]" />
          <div className="absolute top-1/3 -right-32 w-[42rem] h-[42rem] rounded-full bg-[#313E5E]/40 blur-[165px]" />
          <div className="absolute top-[22%] left-[38%] w-[26rem] h-[16rem] -rotate-12 rounded-full bg-[#CFCBBF]/[0.07] blur-[110px]" />
          <div className="absolute bottom-0 left-10 w-[40rem] h-[30rem] rounded-full bg-[#1B2340]/55 blur-[150px]" />
        </div>

        {/* Subtle Starlight Field in Galactic Core Cream (#CFCBBF) */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translate3d(${mouseOffset.x * -8}px, ${-scrollY * 0.12}px, 0)`
          }}
        >
          {starParticles.map((s) => (
            <span
              key={s.id}
              className="absolute rounded-full bg-[#CFCBBF]"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                opacity: s.opacity
              }}
            />
          ))}
        </div>

        {/* Subtle Architectural Hairline Grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #6A717B 1px, transparent 1px), linear-gradient(to bottom, #6A717B 1px, transparent 1px)',
            backgroundSize: '96px 96px'
          }}
        />
      </div>

      {/* =====================================================================
          MINIMALIST TOP EDITORIAL NAVIGATION BAR (INSPIRED BY ATLANTIC REF)
      ===================================================================== */}
      <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-[#050714]/75 border-b border-[#6A717B]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Group: Geometric Wordmark + Inline Tracked Sci-Fi Links with Index Glyphs */}
          <div className="flex items-center gap-7 lg:gap-9">
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2.5 text-left group focus:outline-none shrink-0"
            >
              <EmbodiedAIEmblem className="w-7 h-7 transition-transform duration-300 group-hover:scale-105" />
              <span className="font-orbitron text-sm sm:text-base font-bold tracking-[0.14em] uppercase text-[#CFCBBF]">
                EMBODIED<span className="text-[#6A717B] font-medium">.AI</span>
              </span>
            </button>

            <nav className="hidden xl:flex items-center gap-5 font-tech text-[11px] tracking-[0.22em] uppercase text-[#CFCBBF]/75">
              {[
                { label: 'HOME', id: 'home', sigil: '◈' },
                { label: 'STORY', id: 'story', sigil: '✦' },
                { label: 'MEDIA', id: 'media', sigil: '▣' },
                { label: 'MODELS', id: 'models', sigil: '⌬' },
                { label: 'OPPORTUNITY', id: 'opportunity', sigil: '◎' },
                { label: 'MARKET', id: 'market', sigil: '⟁' },
                { label: 'ROADMAP', id: 'roadmap', sigil: '☍' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-[#CFCBBF] transition-colors py-1 flex items-center gap-1.5 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 hover:after:w-full after:h-[1px] after:bg-[#CFCBBF] after:transition-all"
                >
                  <span className="text-[#6A717B] text-[9px]">{item.sigil}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Right Group: Sharp Rectangular Editorial Action Badges */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setEditMediaMode(!editMediaMode)}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-2 font-tech text-[10px] tracking-[0.18em] uppercase border transition-all ${
                editMediaMode
                  ? 'bg-[#313E5E] text-[#CFCBBF] border-[#CFCBBF]/60'
                  : 'bg-[#1B2340]/45 text-[#CFCBBF]/80 border-[#6A717B]/35 hover:border-[#CFCBBF]/50 hover:text-[#CFCBBF]'
              }`}
              title="Toggle live video/photo upload slots or clean Judge View"
            >
              <GlyphTelemetryGate className="w-3.5 h-3.5 text-[#CFCBBF]" />
              <span>{editMediaMode ? 'EDIT MEDIA: ON' : 'EDIT MEDIA'}</span>
            </button>

            {editMediaMode && (
              <button
                onClick={() => setExportModalOpen(true)}
                className="hidden md:flex items-center gap-1.5 px-3 py-2 font-tech text-[10px] tracking-[0.18em] uppercase bg-[#1B2340]/80 text-[#CFCBBF] border border-[#CFCBBF]/45 hover:bg-[#313E5E] transition-all"
              >
                <Copy className="w-3 h-3" />
                <span>SAVE CONFIG</span>
              </button>
            )}

            <button
              onClick={() => setBrandModalOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 font-tech text-[10px] tracking-[0.18em] uppercase bg-[#1B2340]/45 hover:bg-[#313E5E]/60 text-[#CFCBBF] border border-[#6A717B]/35 transition-all"
            >
              <GlyphStarCompass className="w-3.5 h-3.5 text-[#CFCBBF]" />
              <span>BRAND KIT</span>
            </button>

            {/* Primary Sharp Rectangular CTA Badge matching reference top-right button */}
            <button
              onClick={() => {
                setBriefTab('sections');
                setBriefDrawerOpen(true);
              }}
              className="px-4 py-2.5 bg-[#CFCBBF] hover:bg-[#EFECE4] text-[#050714] font-orbitron font-bold text-[10px] tracking-[0.2em] uppercase transition-all shrink-0 flex items-center gap-1.5"
            >
              <span>FULL BRIEF (10)</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 bg-[#1B2340]/60 border border-[#6A717B]/40 text-[#CFCBBF]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden px-5 py-5 bg-[#050714]/95 backdrop-blur-2xl border-b border-[#6A717B]/30 space-y-3">
            <div className="grid grid-cols-2 gap-2 font-tech text-[11px] tracking-[0.2em] uppercase">
              {[
                { label: '◈ 01. HOME', id: 'home' },
                { label: '✦ 02. STORY', id: 'story' },
                { label: '▣ 03. VIDEO & MEDIA', id: 'media' },
                { label: '⌬ 04. VLAM MODELS', id: 'models' },
                { label: '◎ 05. OPPORTUNITY', id: 'opportunity' },
                { label: '⟁ 06. MARKET & COMP', id: 'market' },
                { label: '☍ 07. GTM & ROADMAP', id: 'roadmap' },
                { label: '❖ 08. GALLERY (6)', id: 'gallery' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left px-3 py-2.5 bg-[#1B2340]/45 border border-[#6A717B]/25 text-[#CFCBBF]"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#6A717B]/25">
              <button
                onClick={() => setEditMediaMode(!editMediaMode)}
                className="flex-1 py-2.5 px-3 font-tech text-[10px] tracking-[0.18em] uppercase bg-[#313E5E]/70 text-[#CFCBBF] border border-[#6A717B]/40"
              >
                {editMediaMode ? 'SWITCH TO JUDGE VIEW' : 'ENABLE EDIT MEDIA'}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setBrandModalOpen(true);
                }}
                className="flex-1 py-2.5 px-3 font-tech text-[10px] tracking-[0.18em] uppercase bg-[#1B2340]/70 text-[#CFCBBF] border border-[#6A717B]/40"
              >
                BRAND KIT (FONTS &amp; GLYPHS)
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          FULL-VIEWPORT MONUMENTAL EDITORIAL HERO (ORBITRON + ARBITRARY SIGILS)
      ===================================================================== */}
      <section
        id="home"
        className="relative min-h-screen pt-20 pb-8 px-5 sm:px-8 flex flex-col justify-between overflow-hidden border-b border-[#6A717B]/25"
      >
        {/* Multi-Layer Atmospheric Orbital / Visor Photographic Silhouette Backdrop */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translate3d(${mouseOffset.x * -18}px, ${scrollY * 0.25 + mouseOffset.y * -12}px, 0) scale(1.08)`
            }}
          >
            <img
              src={heroBackdropImg}
              alt="Orbital Horizon Backdrop"
              className="w-full h-full object-cover object-center opacity-35 mix-blend-luminosity"
            />
          </div>
          {/* Atmospheric Cosmic Navy & Astral Dusk Color Wash Over Silhouette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 52% 44%, rgba(49, 62, 94, 0.48) 0%, rgba(27, 35, 64, 0.68) 42%, rgba(5, 7, 20, 0.95) 85%)'
            }}
          />
          {/* Warm Andromeda Core Glow Behind Center Lockup */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[20rem] rounded-full bg-[#CFCBBF]/[0.08] blur-[120px] will-change-transform"
            style={{
              transform: `translate3d(${mouseOffset.x * -10}px, ${mouseOffset.y * -8}px, 0)`
            }}
          />
        </div>

        {/* Top Micro Status Strip (With Arbitrary Telemetry Coordinates & Optional Swapper) */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto pt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-tech text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#6A717B]">
            <GlyphOrbitalVector className="w-4 h-4 text-[#CFCBBF]" />
            <span>AEROSPACE &amp; AVIATION // INNOVATION STAGE</span>
            <span className="hidden md:inline text-[#CFCBBF]/60">• [LEO 400.2 KM // INC 51.6°]</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden lg:flex items-center gap-1.5 font-tech text-[10px] tracking-[0.22em] uppercase text-[#6A717B]">
              <GlyphPulseSigil className="w-3.5 h-3.5 text-[#CFCBBF]" />
              <span>SYS.VLAM // 5-STREAM SYNC</span>
            </span>

            {editMediaMode && (
              <button
                onClick={() => setShowHeroCustomizer(!showHeroCustomizer)}
                className="px-3 py-1.5 bg-[#1B2340]/80 border border-[#CFCBBF]/45 font-tech text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF] flex items-center gap-1.5 hover:bg-[#313E5E]"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{showHeroCustomizer ? 'CLOSE PHOTO EDITOR' : 'CUSTOMIZE PARALLAX PHOTOS'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Optional Floating Customizer for the 3 Parallax Space/Galaxy Photos */}
        {editMediaMode && showHeroCustomizer && (
          <div className="relative z-20 max-w-2xl w-full mx-auto my-3 p-5 bg-[#050714]/95 backdrop-blur-2xl border border-[#CFCBBF]/45 space-y-3">
            <div className="flex items-center justify-between font-tech text-[11px] tracking-[0.2em] uppercase text-[#CFCBBF]">
              <span>PARALLAX SPACE &amp; ANDROMEDA BACKDROP PHOTOS</span>
              <button onClick={() => setShowHeroCustomizer(false)} className="text-[#6A717B] hover:text-[#CFCBBF]">
                <X className="w-4 h-4" />
              </button>
            </div>
            {[
              { label: '1. Hero Atmospheric Space Silhouette:', val: heroBackdropImg, setter: setHeroBackdropImg },
              { label: '2. Orbital Satellite Targeting HUD Photo:', val: hudSatImg, setter: setHudSatImg },
              { label: '3. Mid-Page Andromeda Galaxy Parallax Divider:', val: dividerGalaxyImg, setter: setDividerGalaxyImg }
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <label className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#6A717B]">
                  {item.label}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={item.val}
                    onChange={(e) => item.setter(e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-[#1B2340]/50 border border-[#6A717B]/40 text-xs text-[#EFECE4] focus:outline-none focus:border-[#CFCBBF]"
                  />
                  <label className="px-3 py-1.5 bg-[#313E5E] hover:bg-[#313E5E]/80 border border-[#CFCBBF]/35 font-mono text-[10px] tracking-[0.15em] uppercase text-[#CFCBBF] cursor-pointer flex items-center gap-1.5 shrink-0">
                    <Upload className="w-3 h-3" />
                    <span>UPLOAD</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageFileSelect(e, item.setter)}
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CENTER MONUMENTAL SPLIT TYPOGRAPHY WITH ORBITRON + HUD RETICLE BRACKETS */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-10 sm:py-14 space-y-10">
          <div className="relative px-3 sm:px-6 py-6">
            {/* Outer Arbitrary Sci-Fi Corner Reticle Brackets Framing Monumental Words */}
            <span className="pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#CFCBBF]/55" />
            <span className="pointer-events-none absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#CFCBBF]/55" />
            <span className="pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#CFCBBF]/55" />
            <span className="pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#CFCBBF]/55" />

            {/* Floating Coordinate Sigils */}
            <div className="hidden md:flex items-center justify-between font-tech text-[10px] tracking-[0.26em] uppercase text-[#6A717B] mb-4">
              <span className="flex items-center gap-1.5">
                <GlyphStarCompass className="w-3.5 h-3.5 text-[#CFCBBF]" />
                <span>VEC.01 // HUMAN-INTENT ENCODING</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span>VEC.02 // AUTONOMOUS ORBITAL EXECUTION</span>
                <GlyphRadarArc className="w-3.5 h-3.5 text-[#CFCBBF]" />
              </span>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
              {/* Left Monumental Lockup: SENSE / [CREAM RECTANGLE] INTENT */}
              <div
                className="space-y-3 sm:space-y-4 will-change-transform"
                style={{
                  transform: `translate3d(${mouseOffset.x * 8}px, ${mouseOffset.y * 6}px, 0)`
                }}
              >
                <div className="font-orbitron text-4xl sm:text-6xl xl:text-[4.65rem] font-bold tracking-[0.12em] leading-[1.05] text-[#CFCBBF] uppercase">
                  SENSE
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <div
                    className="relative w-20 sm:w-36 h-10 sm:h-14 bg-[#CFCBBF] shrink-0 shadow-[0_0_40px_rgba(207,203,191,0.22)] flex items-center justify-between px-2.5"
                    aria-hidden="true"
                  >
                    <span className="w-1.5 h-1.5 bg-[#050714]" />
                    <span className="font-tech text-[9px] tracking-[0.22em] text-[#050714] hidden sm:inline">
                      VLAM-05
                    </span>
                    <span className="w-1.5 h-1.5 bg-[#050714]" />
                  </div>
                  <span className="font-orbitron text-4xl sm:text-6xl xl:text-[4.65rem] font-bold tracking-[0.12em] leading-[1.05] text-[#CFCBBF] uppercase">
                    INTENT
                  </span>
                </div>
              </div>

              {/* Right Monumental Lockup: REPAIR [DUSK BLUE SQUARE] / ORBITS */}
              <div
                className="space-y-3 sm:space-y-4 lg:text-right will-change-transform"
                style={{
                  transform: `translate3d(${mouseOffset.x * -8}px, ${mouseOffset.y * 6}px, 0)`
                }}
              >
                <div className="flex items-center lg:justify-end gap-4 sm:gap-6">
                  <span className="font-orbitron text-4xl sm:text-6xl xl:text-[4.65rem] font-bold tracking-[0.12em] leading-[1.05] text-[#CFCBBF] uppercase">
                    REPAIR
                  </span>
                  <div
                    className="w-10 sm:w-14 h-10 sm:h-14 bg-[#313E5E] border border-[#CFCBBF]/50 shrink-0 shadow-[0_0_30px_rgba(49,62,94,0.55)] flex items-center justify-center text-[#CFCBBF]"
                    aria-hidden="true"
                  >
                    <GlyphStarCompass className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>
                <div className="font-orbitron text-4xl sm:text-6xl xl:text-[4.65rem] font-bold tracking-[0.12em] leading-[1.05] text-[#CFCBBF] uppercase">
                  ORBITS
                </div>
              </div>
            </div>
          </div>

          {/* Centered Wide-Tracked Sci-Fi Official Project Subtitle */}
          <div className="text-center max-w-4xl mx-auto space-y-3 pt-1">
            <h1 className="font-michroma text-[11px] sm:text-xs md:text-sm tracking-[0.22em] uppercase text-[#CFCBBF] leading-relaxed">
              INCORPORATION OF EMBODIED AI AND VLAM FOR RADIATION-SAFE SATELLITE MAINTENANCE
            </h1>
            <p className="font-tech text-[11px] tracking-[0.22em] uppercase text-[#6A717B] flex items-center justify-center gap-2">
              <span>◈</span>
              <span>“INTELLIGENT ROBOTS REPAIRING SATELLITES, PROTECTING ASTRONAUTS.”</span>
              <span>◈</span>
            </p>
          </div>

          {/* Frosted Glassmorphic Telemetry & Quick Action Strip with HUD Ticks */}
          <div className="relative max-w-5xl mx-auto bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-4 sm:p-5">
            <HudCornerTicks />
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
              <div className="border-l-2 border-[#CFCBBF] pl-3.5">
                <div className="font-orbitron text-lg sm:text-xl font-bold tracking-wider text-[#CFCBBF]">15 KM/S</div>
                <div className="font-tech text-[10px] tracking-[0.16em] uppercase text-[#6A717B]">
                  Debris Collision Speed
                </div>
              </div>

              <div className="border-l-2 border-[#313E5E] pl-3.5">
                <div className="font-orbitron text-lg sm:text-xl font-bold tracking-wider text-[#CFCBBF]">$3.18B</div>
                <div className="font-tech text-[10px] tracking-[0.16em] uppercase text-[#6A717B]">
                  2026 On-Orbit Market
                </div>
              </div>

              <div className="border-l-2 border-[#6A717B]/60 pl-3.5">
                <div className="font-orbitron text-lg sm:text-xl font-bold tracking-wider text-[#CFCBBF]">5-STREAM</div>
                <div className="font-tech text-[10px] tracking-[0.16em] uppercase text-[#6A717B]">
                  Vis+Gaze+EMG+EEG+Traj
                </div>
              </div>

              <div className="sm:col-span-2 flex flex-wrap sm:justify-end gap-2.5">
                <button
                  onClick={() => scrollToSection('media')}
                  className="px-4 py-2.5 bg-[#CFCBBF] hover:bg-[#EFECE4] text-[#050714] font-orbitron font-bold text-[10px] tracking-[0.18em] uppercase transition-all flex items-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>PITCH VIDEO</span>
                </button>
                <button
                  onClick={() => scrollToSection('models')}
                  className="px-4 py-2.5 bg-[#313E5E]/70 hover:bg-[#313E5E] text-[#CFCBBF] border border-[#6A717B]/45 font-tech text-[11px] tracking-[0.2em] uppercase transition-all flex items-center gap-2"
                >
                  <span>VLAM SIMULATOR</span>
                  <GlyphChevronMatrix className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM EDGE 3-POINT HERO ANCHOR BAR (WITH CENTER STAR-CROSSHAIR GLYPH) */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto pt-4 border-t border-[#6A717B]/20 flex items-center justify-between font-tech text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#CFCBBF]/85">
          <div className="flex items-center gap-2">
            <span className="font-orbitron font-bold tracking-[0.16em] text-[#CFCBBF]">EMBODIED.AI</span>
            <span className="hidden sm:inline text-[#6A717B]">// SHANICE &amp; TIFFANY</span>
          </div>

          <button
            onClick={() => scrollToSection('elevator')}
            className="p-2 hover:bg-[#1B2340]/60 border border-transparent hover:border-[#6A717B]/35 transition-all group"
            title="Scroll to Elevator Pitch & Orbital HUD"
          >
            <FourDotCrosshair className="w-5 h-5 group-hover:scale-110 group-hover:rotate-45 transition-transform duration-300" />
          </button>

          <div className="text-right text-[#CFCBBF] flex items-center gap-2">
            <span className="hidden sm:inline text-[#6A717B]">◈</span>
            <span>CONRAD CHALLENGE CHINA</span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MAIN CONTENT CONTAINER
      ===================================================================== */}
      <main className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 py-20 space-y-28">
        {/* ===================================================================
            SECTION 01: ELEVATOR PITCH & LIVE ORBITAL SATELLITE PARALLAX HUD
        =================================================================== */}
        <section id="elevator" className="scroll-mt-24">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 7 Cols: 150-Word Elevator Pitch Glass Panel */}
            <div className="relative lg:col-span-7 bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <HudCornerTicks />
              <div className="space-y-4">
                <SectionEyebrow
                  glyph={GlyphOrbitalVector}
                  code="SECTION 01 // ELEVATOR PITCH"
                  rightTag="NASA & CASC APPLICABLE"
                />

                <h2 className="font-orbitron text-xl sm:text-2xl font-bold tracking-[0.06em] uppercase text-[#CFCBBF] leading-snug">
                  Moving Robotic Servicing Arms Beyond 2D Camera Blind Spots &amp; Manual Teleoperation
                </h2>

                <p className="text-sm sm:text-base text-[#EFECE4]/90 leading-relaxed">
                  Spacewalking, or extravehicular activity (EVA), exposes astronauts to harsh radiation and high physical risk while tens of thousands of active satellites and hundreds of millions of debris fragments crowd orbit at up to{' '}
                  <strong className="text-[#CFCBBF] font-semibold">15 kilometres per second</strong>. We plan to solve this by creating a{' '}
                  <strong className="text-[#CFCBBF] font-semibold">multimodal vision-language-action model (VLAM)</strong> for robotic arms that can move past 2D camera blind spots and constant manual teleoperation, adapting autonomously to glare, shadows, and unfamiliar spacecraft hardware.
                </p>

                <p className="text-sm sm:text-base text-[#EFECE4]/85 leading-relaxed">
                  This reduces astronauts’ risk for space exploration organisations and companies—supporting missions across agencies such as{' '}
                  <strong className="text-[#CFCBBF]">NASA and CASC</strong>, and extending to scaled space station and constellation operations. We aim to create a safer environment for astronauts to clean space debris and repair satellites in an early-stage on-orbit servicing market worth around{' '}
                  <strong className="text-[#CFCBBF]">$3.18 billion in 2026</strong>, with rapid projected expansion.
                </p>
              </div>

              <div className="pt-4 border-t border-[#6A717B]/25 flex flex-wrap items-center justify-between gap-4">
                <div className="font-tech text-[11px] tracking-[0.16em] uppercase text-[#6A717B] flex items-center gap-2">
                  <GlyphStarCompass className="w-3.5 h-3.5 text-[#CFCBBF]" />
                  <span>“ROBOTS FIX THE COSMIC MESS; ASTRONAUTS SKIP THE SPACEWALK STRESS.”</span>
                </div>
                <button
                  onClick={() => {
                    setBriefTab('sections');
                    setBriefDrawerOpen(true);
                  }}
                  className="font-tech text-[11px] tracking-[0.2em] uppercase text-[#CFCBBF] hover:underline underline-offset-4 flex items-center gap-1.5"
                >
                  <span>READ VERBATIM BRIEF</span>
                  <GlyphChevronMatrix className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right 5 Cols: Interactive Orbital Satellite Parallax HUD Window */}
            <div className="relative lg:col-span-5 bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-5 flex flex-col justify-between space-y-4">
              <HudCornerTicks />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.2em] uppercase text-[#CFCBBF]">
                  <GlyphRadarArc className="w-4 h-4 text-[#CFCBBF] animate-spin" style={{ animationDuration: '14s' }} />
                  <span>ORBITAL SATELLITE PARALLAX HUD</span>
                </div>
                {editMediaMode ? (
                  <label className="px-2.5 py-1 bg-[#313E5E] border border-[#CFCBBF]/40 font-tech text-[10px] tracking-[0.16em] uppercase text-[#CFCBBF] cursor-pointer flex items-center gap-1">
                    <Upload className="w-3 h-3" />
                    <span>SWAP PHOTO</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageFileSelect(e, setHudSatImg)}
                    />
                  </label>
                ) : (
                  <span className="font-tech text-[10px] tracking-[0.16em] uppercase text-[#6A717B]">
                    ALOHA • ROS • OPENPI
                  </span>
                )}
              </div>

              {/* Parallax Viewport */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#050714] border border-[#6A717B]/35">
                <img
                  src={hudSatImg}
                  alt="Orbital Satellite Target"
                  className="absolute inset-0 w-full h-[126%] -top-[13%] object-cover object-center opacity-80 will-change-transform"
                  style={{
                    transform: `translate3d(${mouseOffset.x * -14}px, ${Math.min(32, scrollY * 0.08) + mouseOffset.y * -10}px, 0) scale(1.1)`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050714] via-[#1B2340]/25 to-transparent" />

                {/* Architectural Targeting Reticle SVG in #CFCBBF and #6A717B */}
                <svg
                  viewBox="0 0 400 260"
                  className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
                  style={{
                    transform: `translate3d(${mouseOffset.x * 10}px, ${mouseOffset.y * 8}px, 0)`
                  }}
                >
                  <path d="M 16 34 L 16 16 L 34 16" fill="none" stroke="#CFCBBF" strokeWidth="1.5" />
                  <path d="M 384 34 L 384 16 L 366 16" fill="none" stroke="#CFCBBF" strokeWidth="1.5" />
                  <path d="M 16 226 L 16 244 L 34 244" fill="none" stroke="#CFCBBF" strokeWidth="1.5" />
                  <path d="M 384 226 L 384 244 L 366 244" fill="none" stroke="#CFCBBF" strokeWidth="1.5" />

                  <path
                    d="M -10 198 Q 200 108 410 176"
                    fill="none"
                    stroke="#6A717B"
                    strokeWidth="1.2"
                    strokeDasharray="5 5"
                  />

                  <g transform="translate(222, 118)">
                    <circle r="34" fill="none" stroke="#CFCBBF" strokeWidth="1.2" strokeDasharray="8 6" />
                    <rect x="-14" y="-14" width="28" height="28" fill="rgba(49,62,94,0.35)" stroke="#CFCBBF" strokeWidth="1.2" />
                    <rect x="-2.5" y="-2.5" width="5" height="5" fill="#CFCBBF" />
                    <line x1="-46" y1="0" x2="-22" y2="0" stroke="#CFCBBF" strokeWidth="1.2" />
                    <line x1="22" y1="0" x2="46" y2="0" stroke="#CFCBBF" strokeWidth="1.2" />
                    <text x="22" y="-22" fill="#CFCBBF" fontSize="8" fontFamily="monospace" letterSpacing="1.5">
                      GAZE+EMG INTENT LOCK
                    </text>
                  </g>

                  <path
                    d="M 84 218 L 142 156 L 208 124"
                    fill="none"
                    stroke="#CFCBBF"
                    strokeWidth="2.2"
                    strokeDasharray="4 2"
                  />
                  <rect x="139" y="153" width="6" height="6" fill="#313E5E" stroke="#CFCBBF" strokeWidth="1" />
                </svg>

                <div className="absolute bottom-3 inset-x-3 px-3 py-2 bg-[#050714]/85 backdrop-blur-md border border-[#6A717B]/35 flex items-center justify-between font-tech text-[10px] tracking-[0.15em] uppercase">
                  <span className="text-[#CFCBBF]">LEO 400 KM • GLARE COMPENSATED</span>
                  <span className="text-[#6A717B]">100M+ DEBRIS FRAGMENTS</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[#050714]/60 border border-[#6A717B]/25">
                  <div className="font-orbitron text-sm font-bold tracking-wider text-[#CFCBBF]">10,000s</div>
                  <div className="font-tech text-[10px] tracking-[0.14em] uppercase text-[#6A717B] mt-0.5">Active Satellites</div>
                </div>
                <div className="p-3 bg-[#050714]/60 border border-[#6A717B]/25">
                  <div className="font-orbitron text-sm font-bold tracking-wider text-[#CFCBBF]">ZERO EVA</div>
                  <div className="font-tech text-[10px] tracking-[0.14em] uppercase text-[#6A717B] mt-0.5">Routine Servicing Goal</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 02: INNOVATION VIDEO & HKU LAB DEMO THEATER (MEDIA SLOTS)
        =================================================================== */}
        <section id="media" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#6A717B]/25 pb-5">
            <div className="flex-1">
              <SectionEyebrow
                glyph={GlyphTelemetryGate}
                code="DEDICATED VIDEO SPACE // CONRAD PITCH & LAB FOOTAGE"
              />
              <h2 className="font-orbitron text-2xl sm:text-3xl font-bold tracking-[0.08em] text-[#CFCBBF] mt-1.5 uppercase">
                Innovation Video &amp; ALOHA Lab Theater
              </h2>
            </div>

            {/* Sharp Editorial Video Switcher Tabs */}
            <div className="flex border border-[#6A717B]/40 bg-[#050714] shrink-0">
              <button
                onClick={() => setActiveVideoTab('pitch')}
                className={`px-4 py-2.5 font-tech text-[10px] sm:text-[11px] tracking-[0.18em] uppercase transition-all flex items-center gap-2 ${
                  activeVideoTab === 'pitch'
                    ? 'bg-[#CFCBBF] text-[#050714] font-bold'
                    : 'text-[#CFCBBF]/75 hover:bg-[#1B2340]/60'
                }`}
              >
                <GlyphStarCompass className="w-3.5 h-3.5" />
                <span>01. PITCH VIDEO (3–5 MIN)</span>
              </button>
              <button
                onClick={() => setActiveVideoTab('lab')}
                className={`px-4 py-2.5 font-tech text-[10px] sm:text-[11px] tracking-[0.18em] uppercase transition-all flex items-center gap-2 ${
                  activeVideoTab === 'lab'
                    ? 'bg-[#CFCBBF] text-[#050714] font-bold'
                    : 'text-[#CFCBBF]/75 hover:bg-[#1B2340]/60'
                }`}
              >
                <GlyphPulseSigil className="w-3.5 h-3.5" />
                <span>02. HKU LAB ALOHA DEMO</span>
              </button>
            </div>
          </div>

          <div className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-4 sm:p-6 space-y-4">
            <HudCornerTicks />
            <div className="flex flex-wrap items-center justify-between gap-2 font-tech text-[11px] tracking-[0.16em] uppercase">
              <span className="text-[#CFCBBF] flex items-center gap-2">
                <GlyphChevronMatrix className="w-3.5 h-3.5 text-[#CFCBBF]" />
                <span>{activeVideoTab === 'pitch' ? MEDIA_CONFIG.pitchVideoTitle : MEDIA_CONFIG.labDemoVideoTitle}</span>
              </span>
              <span className="text-[#6A717B]">YOUTUBE • BILIBILI (B站 BV ID) • LOCAL MP4 (&lt;800 MB)</span>
            </div>

            {/* 16:9 Cinema Frame */}
            <div className="relative w-full aspect-video bg-[#050714] border border-[#6A717B]/35 overflow-hidden flex items-center justify-center">
              {parsedVideo.type === 'video' ? (
                <video key={parsedVideo.src} src={parsedVideo.src} controls className="w-full h-full object-contain bg-black" />
              ) : parsedVideo.type === 'iframe' ? (
                <iframe
                  key={parsedVideo.src}
                  src={parsedVideo.src}
                  title="Team Embodied AI Video"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div className="relative w-full h-full flex flex-col items-center justify-center text-center p-6 overflow-hidden">
                  <img
                    src={dividerGalaxyImg}
                    alt="Andromeda Standby Frame"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050714] via-[#050714]/80 to-[#050714]/70" />

                  <div className="relative z-10 max-w-lg space-y-4">
                    <div className="w-14 h-14 mx-auto bg-[#1B2340]/80 border border-[#CFCBBF]/50 flex items-center justify-center text-[#CFCBBF]">
                      <GlyphTelemetryGate className="w-7 h-7" />
                    </div>
                    <div className="space-y-2">
                      <div className="font-orbitron text-xs font-bold tracking-[0.2em] uppercase text-[#CFCBBF]">
                        {activeVideoTab === 'pitch'
                          ? 'CONRAD INNOVATION STAGE VIDEO SLOT'
                          : 'HKU INFOBODIED AI LAB & ALOHA TELEOPERATION SLOT'}
                      </div>
                      <p className="text-xs sm:text-sm text-[#EFECE4]/75 leading-relaxed">
                        {editMediaMode
                          ? 'Paste your YouTube link, Bilibili BV ID/URL, or upload a local .mp4 below to embed your video directly inside this frame.'
                          : 'Enable "EDIT MEDIA" in the top navigation bar to attach your YouTube/Bilibili link or preview a local .mp4 video file.'}
                      </p>
                    </div>
                    <div className="pt-1 flex flex-wrap justify-center gap-3">
                      {!editMediaMode ? (
                        <button
                          onClick={() => setEditMediaMode(true)}
                          className="px-4 py-2.5 bg-[#CFCBBF] text-[#050714] font-orbitron font-bold text-[10px] tracking-[0.18em] uppercase"
                        >
                          ENABLE EDIT MEDIA TO ADD VIDEO
                        </button>
                      ) : (
                        <label className="px-4 py-2.5 bg-[#CFCBBF] hover:bg-[#EFECE4] text-[#050714] font-orbitron font-bold text-[10px] tracking-[0.18em] uppercase cursor-pointer flex items-center gap-2">
                          <Upload className="w-3.5 h-3.5" />
                          <span>SELECT LOCAL .MP4 FILE</span>
                          <input
                            type="file"
                            accept="video/mp4,video/webm,video/*"
                            className="hidden"
                            onChange={(e) => handleLocalVideoUpload(e, activeVideoTab)}
                          />
                        </label>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Video Link / File Bar in Edit Mode */}
            {editMediaMode && (
              <div className="p-4 bg-[#050714]/90 border border-[#6A717B]/35 flex flex-col md:flex-row items-stretch md:items-center gap-3">
                <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#CFCBBF] flex items-center gap-1.5 shrink-0">
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{activeVideoTab === 'pitch' ? 'PITCH URL:' : 'LAB URL:'}</span>
                </span>
                <input
                  type="text"
                  value={activeVideoTab === 'pitch' ? pitchVideoInput : labVideoInput}
                  onChange={(e) =>
                    activeVideoTab === 'pitch'
                      ? setPitchVideoInput(e.target.value)
                      : setLabVideoInput(e.target.value)
                  }
                  placeholder="Paste YouTube link, Bilibili link / BV1xx..., or .mp4 path"
                  className="flex-1 px-3 py-2 bg-[#1B2340]/45 border border-[#6A717B]/40 text-xs text-[#EFECE4] placeholder:text-[#6A717B] focus:outline-none focus:border-[#CFCBBF]"
                />
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() =>
                      activeVideoTab === 'pitch'
                        ? setPitchVideoUrl(pitchVideoInput)
                        : setLabVideoUrl(labVideoInput)
                    }
                    className="px-4 py-2 bg-[#CFCBBF] text-[#050714] font-mono font-semibold text-[10px] tracking-[0.18em] uppercase"
                  >
                    EMBED
                  </button>
                  <label className="px-3.5 py-2 bg-[#313E5E] text-[#CFCBBF] border border-[#6A717B]/45 font-mono text-[10px] tracking-[0.18em] uppercase cursor-pointer flex items-center gap-1.5">
                    <Upload className="w-3 h-3" />
                    <span>MP4</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/*"
                      className="hidden"
                      onChange={(e) => handleLocalVideoUpload(e, activeVideoTab)}
                    />
                  </label>
                  {currentVideoRaw && (
                    <button
                      onClick={() => {
                        if (activeVideoTab === 'pitch') {
                          setPitchVideoUrl('');
                          setPitchVideoInput('');
                        } else {
                          setLabVideoUrl('');
                          setLabVideoInput('');
                        }
                      }}
                      className="px-3 py-2 bg-[#1B2340] border border-[#6A717B]/40 font-mono text-[10px] tracking-[0.16em] uppercase text-[#CFCBBF]"
                    >
                      CLEAR
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ===================================================================
            RUBRIC 01: TEAM STORY, FOUNDERS, PHOTO FRAMES & VALUES (团队故事)
        =================================================================== */}
        <section id="story" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#6A717B]/25 pb-5">
            <div className="w-full">
              <SectionEyebrow
                glyph={GlyphStarCompass}
                code="RUBRIC REQUIREMENT 01 // TEAM STORY (团队故事)"
                rightTag="SHANICE & TIFFANY • VEX • HKU LAB • HKUST"
              />
              <h2 className="font-orbitron text-2xl sm:text-3xl font-bold tracking-[0.08em] text-[#CFCBBF] mt-1.5 uppercase">
                From HKU InfoBodied AI Lab to Orbital Stewardship
              </h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Founding Story Narrative */}
            <div className="relative lg:col-span-7 bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-7 sm:p-8 space-y-5">
              <HudCornerTicks />
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#313E5E]/60 border border-[#6A717B]/40 font-tech text-[10px] tracking-[0.2em] uppercase text-[#CFCBBF]">
                <GlyphStarCompass className="w-3.5 h-3.5" />
                <span>FOUNDING MOTIVATION</span>
              </div>
              <h3 className="font-orbitron text-lg sm:text-xl font-bold tracking-[0.05em] uppercase text-[#CFCBBF] leading-snug">
                When Classroom Radiation Physics Met Hong Kong’s First Astronaut Headline
              </h3>
              <p className="text-sm sm:text-base text-[#EFECE4]/90 leading-relaxed">
                Shanice and Tiffany built their foundation in terrestrial robotics through{' '}
                <strong className="text-[#CFCBBF]">VEX Robotics</strong> and interning at{' '}
                <strong className="text-[#CFCBBF]">HKU’s InfoBodied AI Lab under Professor Yang Yanchao</strong>, where they trained{' '}
                <strong className="text-[#CFCBBF]">ALOHA robotic arms</strong> with multimodalities for autonomous pick-and-place medical assistance tasks.
              </p>
              <p className="text-sm sm:text-base text-[#EFECE4]/85 leading-relaxed">
                Space became their focus when physics lessons on ionizing radiation effects on humans coincided with major spaceflight headlines—including{' '}
                <strong className="text-[#CFCBBF]">Hong Kong’s first astronaut, Lai Ka Ying</strong>—making spacewalk risks and orbital waste feel immediate and real.
              </p>
              <div className="p-4 bg-[#050714]/75 border-l-2 border-[#CFCBBF] text-xs sm:text-sm text-[#EFECE4]/85 leading-relaxed">
                <strong className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#CFCBBF] block mb-1">
                  GROUNDED SCIENTIFIC CREDIBILITY
                </strong>
                Unlike Earth settings where researchers can easily step in or reset a scene, spacewalks expose astronauts to cumulative radiation while crowded orbits turn failed satellites into long-term debris. Rather than claiming a flight-ready satellite today, we are bridging classroom physics, Shanice’s{' '}
                <strong className="text-[#CFCBBF]">HKUST physics coursework</strong>, and multimodal manipulation from our HKU lab work to validate an autonomous robotic control layer step by step.
              </div>
            </div>

            {/* Founder Profile Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {[
                {
                  initial: 'S',
                  name: 'Shanice',
                  role: 'CO-FOUNDER // PHYSICS & EMBODIED AI LEAD',
                  points: [
                    'Intern at HKU InfoBodied AI Lab (Prof. Yang Yanchao), training multimodal ALOHA arms via ROS and OpenPI.',
                    'HKUST Physics coursework & VEX Robotics competitor; leads spinning-platform centripetal microgravity rig mechanics.'
                  ]
                },
                {
                  initial: 'T',
                  name: 'Tiffany',
                  role: 'CO-FOUNDER // MULTIMODAL BIOSIGNALS & SYSTEMS LEAD',
                  points: [
                    'Intern at HKU InfoBodied AI Lab, calibrating EMG muscle sensors, EEG caps, and eye trackers for master–puppet trials.',
                    'VEX Robotics alumna; leads multimodal data standardization, ablation evaluation, and software licensing strategy.'
                  ]
                }
              ].map((member) => (
                <div
                  key={member.name}
                  className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 flex-1 flex flex-col justify-between"
                >
                  <HudCornerTicks />
                  <div>
                    <div className="flex items-center justify-between border-b border-[#6A717B]/25 pb-3.5">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 bg-[#313E5E] border border-[#CFCBBF]/45 flex items-center justify-center font-orbitron text-base font-bold text-[#CFCBBF]">
                          {member.initial}
                        </div>
                        <div>
                          <h4 className="font-orbitron text-base font-bold tracking-[0.08em] uppercase text-[#CFCBBF]">
                            {member.name}
                          </h4>
                          <p className="font-tech text-[10px] tracking-[0.16em] uppercase text-[#6A717B]">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <GlyphHexCluster className="w-4 h-4 text-[#CFCBBF]/75" />
                    </div>
                    <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#EFECE4]/85">
                      {member.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-[#CFCBBF] mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2 DEDICATED CUSTOMIZABLE TEAM & LAB PHOTO FRAMES */}
          <div className="grid md:grid-cols-2 gap-6">
            {teamPhotos.map((photo, idx) => (
              <div
                key={photo.id}
                className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-4 sm:p-5 space-y-3.5 flex flex-col justify-between"
              >
                <HudCornerTicks />
                <div className="relative w-full aspect-[16/10] bg-[#050714] border border-[#6A717B]/35 overflow-hidden flex items-center justify-center group">
                  {photo.imageUrl ? (
                    <>
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        onClick={() => setLightboxItem(photo)}
                        className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
                      />
                      <button
                        onClick={() => setLightboxItem(photo)}
                        className="absolute top-3 right-3 p-2 bg-[#050714]/85 border border-[#CFCBBF]/40 text-[#CFCBBF] opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Expand Photo"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="p-6 text-center space-y-3">
                      <div className="w-11 h-11 mx-auto bg-[#1B2340] border border-[#6A717B]/45 flex items-center justify-center text-[#CFCBBF]">
                        <GlyphTelemetryGate className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-orbitron text-xs font-bold tracking-[0.14em] uppercase text-[#CFCBBF]">
                          {photo.title}
                        </div>
                        <p className="text-xs text-[#6A717B] mt-1 max-w-xs mx-auto">
                          Dedicated frame for {idx === 0 ? 'Shanice & Tiffany’s team portrait' : 'your HKU InfoBodied AI Lab / VEX Robotics action photo'}.
                        </p>
                      </div>
                      {editMediaMode && (
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <label className="px-3 py-1.5 bg-[#CFCBBF] text-[#050714] font-mono font-semibold text-[10px] tracking-[0.18em] uppercase cursor-pointer flex items-center gap-1.5">
                            <Upload className="w-3 h-3" />
                            <span>UPLOAD PHOTO</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageFileSelect(e, (url) => handleTeamPhotoUpdate(photo.id, { imageUrl: url }))
                              }
                            />
                          </label>
                          <button
                            onClick={() => {
                              setEditingSlotId(photo.id);
                              setTempUrlInput(photo.imageUrl || '');
                            }}
                            className="px-3 py-1.5 bg-[#313E5E] text-[#CFCBBF] border border-[#6A717B]/45 font-mono text-[10px] tracking-[0.18em] uppercase"
                          >
                            PASTE URL
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h4 className="font-mono text-xs tracking-[0.15em] uppercase text-[#CFCBBF]">{photo.title}</h4>
                      {editMediaMode ? (
                        <input
                          type="text"
                          value={photo.caption}
                          onChange={(e) => handleTeamPhotoUpdate(photo.id, { caption: e.target.value })}
                          className="mt-1.5 w-full px-2.5 py-1.5 bg-[#050714]/70 border border-[#6A717B]/40 text-xs text-[#EFECE4] focus:outline-none focus:border-[#CFCBBF]"
                        />
                      ) : (
                        <p className="text-xs text-[#EFECE4]/75 mt-1">{photo.caption}</p>
                      )}
                    </div>

                    {editMediaMode && photo.imageUrl && (
                      <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px] uppercase">
                        <label className="px-2.5 py-1 bg-[#313E5E] text-[#CFCBBF] cursor-pointer">
                          REPLACE
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleImageFileSelect(e, (url) => handleTeamPhotoUpdate(photo.id, { imageUrl: url }))
                            }
                          />
                        </label>
                        <button
                          onClick={() => handleTeamPhotoUpdate(photo.id, { imageUrl: '' })}
                          className="px-2.5 py-1 bg-[#050714] border border-[#6A717B]/40 text-[#6A717B] hover:text-[#CFCBBF]"
                        >
                          CLEAR
                        </button>
                      </div>
                    )}
                  </div>

                  {editMediaMode && editingSlotId === photo.id && (
                    <div className="flex gap-2 pt-1">
                      <input
                        type="text"
                        value={tempUrlInput}
                        onChange={(e) => setTempUrlInput(e.target.value)}
                        placeholder="https://..."
                        className="flex-1 px-3 py-1.5 bg-[#050714] border border-[#6A717B]/45 text-xs text-[#EFECE4]"
                      />
                      <button
                        onClick={() => {
                          handleTeamPhotoUpdate(photo.id, { imageUrl: tempUrlInput });
                          setEditingSlotId(null);
                        }}
                        className="px-3 py-1.5 bg-[#CFCBBF] text-[#050714] font-mono font-semibold text-[10px] tracking-[0.16em] uppercase"
                      >
                        APPLY
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Mission, Vision & Core Values */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: GlyphTelemetryGate,
                tag: '01 // MISSION (使命)',
                title: 'Radiation-Safe Servicing',
                body: 'Reduce astronaut radiation exposure and extravehicular physical strain by empowering robotic arms to interpret human intent and execute hazardous orbital maintenance.'
              },
              {
                icon: GlyphOrbitalVector,
                tag: '02 // VISION (愿景)',
                title: 'Circular Orbital Infrastructure',
                body: 'Transform Earth orbit from a disposable launch-and-abandon zone into a sustainable ecosystem where satellites are routinely repaired, refuelled, and upgraded.'
              },
              {
                icon: GlyphStarCompass,
                tag: '03 // VALUES (价值观)',
                title: 'Safety • Candor • Sustainability',
                body: 'Astronaut safety first (humans command inside; robots work outside), scientific honesty (reporting only what our own trials prove), and long-term debris stewardship.'
              }
            ].map((card) => {
              const CIcon = card.icon;
              return (
                <div
                  key={card.tag}
                  className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 space-y-3 hover:border-[#CFCBBF]/45 transition-colors"
                >
                  <HudCornerTicks />
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#6A717B]">
                      {card.tag}
                    </span>
                    <CIcon className="w-4 h-4 text-[#CFCBBF]" />
                  </div>
                  <h3 className="font-orbitron text-base font-bold tracking-[0.06em] uppercase text-[#CFCBBF]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EFECE4]/80 leading-relaxed">{card.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            FULL-BLEED ANDROMEDA & ORBITAL SERVICING PARALLAX DIVIDER WINDOW
        =================================================================== */}
        <section
          ref={midParallaxRef}
          className="relative h-72 sm:h-80 overflow-hidden border border-[#6A717B]/35 bg-[#050714] flex items-center"
        >
          <HudCornerTicks />
          <img
            src={dividerGalaxyImg}
            alt="Andromeda Galaxy & Orbital Horizon Parallax"
            className="absolute inset-x-0 -top-24 w-full h-[165%] object-cover object-center opacity-55 will-change-transform pointer-events-none"
            style={{
              transform: `translate3d(0, ${midBannerOffset}px, 0) scale(1.06)`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050714]/95 via-[#1B2340]/65 to-[#050714]/90" />

          <div className="relative z-10 w-full px-6 sm:px-12 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#313E5E]/70 border border-[#CFCBBF]/35 font-tech text-[10px] tracking-[0.22em] uppercase text-[#CFCBBF]">
                <GlyphOrbitalVector className="w-3.5 h-3.5" />
                <span>FROM MEDICAL ASSISTANCE TO ORBITAL MAINTENANCE</span>
              </div>
              <h3 className="font-orbitron text-xl sm:text-2xl font-bold tracking-[0.06em] uppercase text-[#CFCBBF] leading-snug">
                Interpreting Human Intent Rather Than Simply Copying Robotic Motion
              </h3>
              <p className="text-xs sm:text-sm text-[#EFECE4]/85 max-w-2xl leading-relaxed">
                Most existing VLAMs train exclusively on robotic trajectories. By encoding forearm EMG force, scalp EEG brain activity, and eye-gaze fixation alongside vision, our control layer adapts to glare, shadows, and unfamiliar satellite hardware.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              {[
                { val: '5 STREAMS', sub: 'TOKEN ENCODERS' },
                { val: 'OPENPI', sub: 'VLAM FRAMEWORK' },
                { val: 'Fc = mω²r', sub: 'CENTRIPETAL RIG' }
              ].map((tag) => (
                <div
                  key={tag.val}
                  className="p-3.5 bg-[#050714]/80 backdrop-blur-md border border-[#6A717B]/40 text-center"
                >
                  <div className="font-orbitron text-xs sm:text-sm font-bold tracking-wider text-[#CFCBBF]">
                    {tag.val}
                  </div>
                  <div className="font-tech text-[9px] sm:text-[10px] tracking-[0.15em] text-[#6A717B] mt-1">
                    {tag.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            RUBRIC 02: INTERACTIVE PRODUCT MODELS (产品模型)
        =================================================================== */}
        <section id="models" className="scroll-mt-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#6A717B]/25 pb-5">
            <div className="w-full">
              <SectionEyebrow
                glyph={GlyphHexCluster}
                code="RUBRIC REQUIREMENT 02 // INTERACTIVE PRODUCT MODELS (产品模型)"
                rightTag="TOKEN ENCODERS • OPENPI • CENTRIPETAL RIG"
              />
              <h2 className="font-orbitron text-2xl sm:text-3xl font-bold tracking-[0.08em] text-[#CFCBBF] mt-1.5 uppercase">
                5-Stream Multimodal VLAM &amp; Spinning-Platform Simulator
              </h2>
            </div>
          </div>

          {/* MODEL 1: 5-STREAM MULTIMODAL VLAM ARCHITECTURE */}
          <div className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 sm:p-8 space-y-6">
            <HudCornerTicks />
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#6A717B]/25 pb-4">
              <div>
                <h3 className="font-orbitron text-base sm:text-lg font-bold tracking-[0.06em] uppercase text-[#CFCBBF] flex items-center gap-2.5">
                  <GlyphHexCluster className="w-5 h-5 text-[#CFCBBF]" />
                  <span>Model 01 — 5-Stream Multimodal Vision-Language-Action Pipeline</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#EFECE4]/75 mt-1">
                  Master–puppet ALOHA teleoperation records five synchronized human &amp; robot streams, tokenizes them via dedicated encoders, and fuses them via Transformers + OpenPI.
                </p>
              </div>
              <span className="font-tech text-[10px] tracking-[0.18em] uppercase px-3 py-1.5 bg-[#313E5E]/70 border border-[#6A717B]/45 text-[#CFCBBF]">
                ◈ SELECT ANY SENSOR NODE
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 4 Cols: 5 Stream Selector Cards with Custom Sensor Glyphs */}
              <div className="lg:col-span-4 flex flex-col gap-2.5">
                {DATA_STREAMS.map((stream) => {
                  const Icon = stream.icon;
                  const selected = activeStream.id === stream.id;
                  return (
                    <button
                      key={stream.id}
                      onClick={() => setActiveStream(stream)}
                      className={`text-left p-3.5 border transition-all flex items-center justify-between gap-3 ${
                        selected
                          ? 'bg-[#313E5E]/80 border-[#CFCBBF] text-[#CFCBBF]'
                          : 'bg-[#050714]/55 border-[#6A717B]/30 text-[#EFECE4]/80 hover:bg-[#1B2340]/70'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 flex items-center justify-center border ${
                            selected ? 'bg-[#CFCBBF] text-[#050714] border-[#CFCBBF]' : 'bg-[#1B2340] text-[#CFCBBF] border-[#6A717B]/40'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-tech text-[10px] tracking-[0.18em] text-[#6A717B]">{stream.code}</div>
                          <div className="font-orbitron text-xs font-bold tracking-[0.06em] uppercase text-[#CFCBBF]">
                            {stream.name}
                          </div>
                        </div>
                      </div>
                      <GlyphChevronMatrix className={`w-4 h-4 ${selected ? 'text-[#CFCBBF]' : 'text-[#6A717B]'}`} />
                    </button>
                  );
                })}
              </div>

              {/* Right 8 Cols: 4-Step Token Fusion Flow & Task Prompt Selector */}
              <div className="lg:col-span-8 bg-[#050714]/70 border border-[#6A717B]/30 p-5 sm:p-6 flex flex-col justify-between gap-6">
                {/* 4-Step Architectural Pipeline */}
                <div className="grid sm:grid-cols-4 gap-3">
                  {[
                    { step: '01 // ENCODE', title: 'Separate Encoders', sub: activeStream.tokenType },
                    { step: '02 // FUSE', title: 'Transformer Fusion', sub: '5 Token Streams + Text' },
                    { step: '03 // PREDICT', title: 'OpenPI VLAM', sub: 'Next 6-DoF Trajectory' },
                    { step: '04 // EXECUTE', title: 'ROS ALOHA Arm', sub: 'Closed-Loop Cycle' }
                  ].map((node, i) => (
                    <div
                      key={node.step}
                      className={`p-3.5 border ${
                        i === 0 ? 'bg-[#313E5E]/45 border-[#CFCBBF]/60' : 'bg-[#1B2340]/40 border-[#6A717B]/30'
                      }`}
                    >
                      <div className="font-tech text-[9px] tracking-[0.2em] uppercase text-[#6A717B]">{node.step}</div>
                      <div className="font-orbitron text-[11px] font-bold tracking-[0.06em] uppercase text-[#CFCBBF] mt-1">
                        {node.title}
                      </div>
                      <div className="text-[11px] text-[#EFECE4]/75 mt-0.5">{node.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Active Stream Deep Dive */}
                <div className="p-5 bg-[#1B2340]/50 border-l-2 border-[#CFCBBF] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-tech text-xs tracking-[0.16em] uppercase text-[#CFCBBF]">
                      {activeStream.code} → {activeStream.tokenType}
                    </span>
                    <span className="font-tech text-[10px] tracking-[0.15em] uppercase text-[#6A717B]">
                      MEDICAL-TO-SPACE ADAPTATION
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#EFECE4]/90 leading-relaxed">
                    <strong className="text-[#CFCBBF]">Signal Capture:</strong> {activeStream.role}
                  </p>
                  <p className="text-xs sm:text-sm text-[#CFCBBF] bg-[#050714]/65 border border-[#6A717B]/30 p-3">
                    <strong>Orbital Benefit:</strong> {activeStream.benefit}
                  </p>
                </div>

                {/* Target Satellite Maintenance Task Prompt Selector */}
                <div className="space-y-3">
                  <div className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#6A717B]">
                    SELECT VLAM NATURAL-LANGUAGE SERVICING INSTRUCTION:
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {SATELLITE_TASKS.map((task) => {
                      const TIcon = task.icon;
                      const active = activeTask.id === task.id;
                      return (
                        <button
                          key={task.id}
                          onClick={() => setActiveTask(task)}
                          className={`p-3 border text-left transition-all flex items-start gap-3 ${
                            active
                              ? 'bg-[#313E5E]/75 border-[#CFCBBF]'
                              : 'bg-[#1B2340]/30 border-[#6A717B]/25 hover:bg-[#1B2340]/60'
                          }`}
                        >
                          <TIcon className="w-4 h-4 text-[#CFCBBF] shrink-0 mt-0.5" />
                          <div>
                            <div className="font-orbitron text-[11px] font-bold tracking-[0.05em] uppercase text-[#CFCBBF]">
                              {task.title}
                            </div>
                            <div className="font-tech text-[10px] text-[#6A717B] mt-0.5">{task.prompt}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="p-3 bg-[#1B2340]/35 border border-[#6A717B]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-[#EFECE4]/85">{activeTask.benefit}</span>
                    <span className="font-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 bg-[#313E5E] text-[#CFCBBF] shrink-0">
                      {activeTask.impact}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MODEL 2: SPINNING-PLATFORM MICROGRAVITY & ORBITAL GLARE SIMULATOR + 4-STAGE VALIDATION */}
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left 6 Cols: Interactive Spinning Turntable Rig */}
            <div className="relative lg:col-span-6 bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <HudCornerTicks />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#6A717B] flex items-center gap-1.5">
                    <GlyphRadarArc className="w-3.5 h-3.5 text-[#CFCBBF]" />
                    <span>MODEL 02 // CENTRIPETAL MICROGRAVITY TESTBED</span>
                  </span>
                  <h3 className="font-orbitron text-base sm:text-lg font-bold tracking-[0.06em] uppercase text-[#CFCBBF] mt-1">
                    Spinning-Platform Microgravity Simulator
                  </h3>
                  <p className="text-xs text-[#EFECE4]/75 mt-1 leading-relaxed">
                    Mounting the ALOHA arm on a rotating platform uses angular velocity (ω) and centripetal force (Fc = mω²r) to simulate microgravity-like dynamic drift on mock satellite parts.
                  </p>
                </div>
                <button
                  onClick={() => setIsSpinning(!isSpinning)}
                  className="px-3 py-2 bg-[#313E5E] hover:bg-[#313E5E]/80 border border-[#CFCBBF]/40 font-tech text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF] flex items-center gap-1.5 shrink-0"
                >
                  {isSpinning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isSpinning ? 'PAUSE' : 'ROTATE'}</span>
                </button>
              </div>

              {/* Top-Down Architectural Turntable SVG */}
              <div className="relative bg-[#050714] border border-[#6A717B]/35 p-4 flex items-center justify-center overflow-hidden">
                {/* Warm Galactic / Solar Glare Wash */}
                <div
                  className="absolute -top-12 -right-12 w-56 h-56 rounded-full pointer-events-none transition-opacity duration-300"
                  style={{
                    background: 'radial-gradient(circle, rgba(207,203,191,0.5) 0%, rgba(207,203,191,0) 72%)',
                    opacity: glareLevel / 100
                  }}
                />
                <svg viewBox="0 0 320 230" className="w-full max-w-md h-auto">
                  <circle
                    cx="160"
                    cy="115"
                    r="98"
                    fill="none"
                    stroke="#6A717B"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <text x="160" y="13" textAnchor="middle" fill="#6A717B" fontSize="8" fontFamily="monospace" letterSpacing="1.5">
                    SAFETY-LIMITED CENTRIPETAL TURNTABLE ENVELOPE
                  </text>

                  <g
                    style={{
                      transformOrigin: '160px 115px',
                      animation: isSpinning ? `spinRig ${Math.max(2.2, 26 / Math.max(4, rpmLevel))}s linear infinite` : 'none'
                    }}
                  >
                    <circle cx="160" cy="115" r="80" fill="rgba(27,35,64,0.75)" stroke="#CFCBBF" strokeWidth="1.8" />
                    <line x1="80" y1="115" x2="240" y2="115" stroke="#6A717B" strokeOpacity="0.35" strokeWidth="1" />
                    <line x1="160" y1="35" x2="160" y2="195" stroke="#6A717B" strokeOpacity="0.35" strokeWidth="1" />

                    {/* Center ALOHA Base */}
                    <rect x="145" y="100" width="30" height="30" fill="#050714" stroke="#CFCBBF" strokeWidth="1.8" />
                    <text x="160" y="118" textAnchor="middle" fill="#CFCBBF" fontSize="6.8" fontFamily="monospace">
                      ALOHA
                    </text>

                    {/* Articulated Arm Link */}
                    <path d="M 175 115 L 201 93 L 214 109" fill="none" stroke="#CFCBBF" strokeWidth="3.5" />

                    {/* Mock Satellite Servicing Fixture */}
                    <rect x="210" y="99" width="16" height="32" fill="#313E5E" stroke="#CFCBBF" strokeWidth="1.5" />
                    <rect x="215" y="112" width="5" height="5" fill="#CFCBBF" />

                    {/* Centripetal Vector */}
                    <path d="M 145 115 L 106 115" stroke="#CFCBBF" strokeWidth="1.6" />
                    <polygon points="106,111 98,115 106,119" fill="#CFCBBF" />
                    <text x="118" y="107" textAnchor="middle" fill="#CFCBBF" fontSize="7.5" fontFamily="monospace">
                      Fc = mω²r
                    </text>
                  </g>
                </svg>
                <style>{`@keyframes spinRig { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
              </div>

              {/* RPM & Glare Controls */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-3.5 bg-[#050714]/70 border border-[#6A717B]/30 space-y-2">
                  <div className="flex justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                    <span className="text-[#6A717B]">ANGULAR VELOCITY</span>
                    <span className="text-[#CFCBBF]">{rpmLevel} RPM ({simulatedMetrics.centripetalG}g)</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="35"
                    value={rpmLevel}
                    onChange={(e) => setRpmLevel(Number(e.target.value))}
                    className="w-full accent-[#CFCBBF] cursor-pointer"
                  />
                </div>

                <div className="p-3.5 bg-[#050714]/70 border border-[#6A717B]/30 space-y-2">
                  <div className="flex justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                    <span className="text-[#6A717B] flex items-center gap-1">
                      <Sun className="w-3 h-3 text-[#CFCBBF]" /> SOLAR GLARE / NOISE
                    </span>
                    <span className="text-[#CFCBBF]">{glareLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="95"
                    value={glareLevel}
                    onChange={(e) => setGlareLevel(Number(e.target.value))}
                    className="w-full accent-[#CFCBBF] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Stage 2 Ablation Hypothesis Comparison & 4-Layer IP Strategy */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 space-y-4">
                <HudCornerTicks />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#CFCBBF] flex items-center gap-1.5">
                    <GlyphPulseSigil className="w-3.5 h-3.5" /> ABLATION HYPOTHESIS TELEMETRY
                  </span>
                  <span className="font-tech text-[9px] tracking-[0.16em] uppercase px-2.5 py-1 bg-[#313E5E]/80 border border-[#6A717B]/45 text-[#CFCBBF]">
                    PROPOSED PRE-TRIAL TARGET MODEL
                  </span>
                </div>

                <h3 className="font-orbitron text-base font-bold tracking-[0.05em] uppercase text-[#CFCBBF]">
                  Trajectory-Only Baseline vs. 5-Stream Intent-Aware VLAM
                </h3>
                <p className="text-xs text-[#EFECE4]/75 leading-relaxed">
                  Adjust the sliders on the left to visualize our controlled Stage 1 vs. Stage 2 validation hypothesis: trajectory-only models degrade under specular glare and distraction, whereas Eye Gaze + EEG + EMG preserve human focus and force intent.
                </p>

                <div className="space-y-3.5 pt-1 font-tech">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1.5">
                      <span className="text-[#6A717B]">STAGE 1: TRAJECTORY-ONLY BASELINE VLAM</span>
                      <span className="text-[#EFECE4]">{simulatedMetrics.baselineAcc}% STABILITY</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#050714] border border-[#6A717B]/30">
                      <div
                        className="h-full bg-[#6A717B] transition-all duration-300"
                        style={{ width: `${simulatedMetrics.baselineAcc}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1.5">
                      <span className="text-[#CFCBBF]">STAGE 2: MULTIMODAL VLAM (+GAZE, EMG, EEG)</span>
                      <span className="text-[#CFCBBF] font-bold">
                        {simulatedMetrics.multimodalAcc}% (+{simulatedMetrics.delta}% GAIN)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-[#050714] border border-[#CFCBBF]/40">
                      <div
                        className="h-full bg-[#CFCBBF] transition-all duration-300"
                        style={{ width: `${simulatedMetrics.multimodalAcc}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 4-Layer Intellectual Property & Defensibility */}
              <div className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 flex-1 space-y-3.5">
                <HudCornerTicks />
                <div className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#CFCBBF] flex items-center gap-2">
                  <GlyphHexCluster className="w-3.5 h-3.5" />
                  <span>4-LAYER IP &amp; COMPETITIVE DEFENSIBILITY</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {[
                    {
                      t: '01. Patent Protection',
                      d: 'Multimodal fusion combining EMG, EEG, gaze & vision encoders to predict robotic trajectories (if proven novel).'
                    },
                    {
                      t: '02. Trade Secrets',
                      d: 'Synchronized multimodal datasets, fine-tuned VLAM model weights, and physiological encoder configurations.'
                    },
                    {
                      t: '03. Copyright',
                      d: 'Custom ROS control integration code, OpenPI fine-tuning scripts, and safety documentation.'
                    },
                    {
                      t: '04. Data & Validation Moat',
                      d: 'Accumulated spinning-platform trials and research/servicing partnerships take competitors years to replicate.'
                    }
                  ].map((ip) => (
                    <div key={ip.t} className="p-3.5 bg-[#050714]/60 border border-[#6A717B]/25">
                      <div className="font-orbitron text-[11px] font-bold tracking-[0.05em] uppercase text-[#CFCBBF]">
                        {ip.t}
                      </div>
                      <p className="text-[#EFECE4]/75 mt-1 leading-relaxed">{ip.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4-STAGE VALIDATION PROTOCOL & 5 QUANTITATIVE METRICS */}
          <div className="relative bg-[#1B2340]/35 backdrop-blur-xl border border-[#6A717B]/30 p-6 sm:p-8 space-y-6">
            <HudCornerTicks />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-tech text-[10px] tracking-[0.22em] uppercase text-[#6A717B]">
                  SECTION 05 // VALIDATION &amp; PROGRESS (HONEST CONCEPT-STAGE ROADMAP)
                </span>
                <h3 className="font-orbitron text-base sm:text-lg font-bold tracking-[0.06em] uppercase text-[#CFCBBF] mt-1">
                  Built on HKU Medical-Robotics Workflow • Validated Across 4 Controlled Stages
                </h3>
              </div>
              <span className="font-tech text-[10px] tracking-[0.16em] uppercase px-3 py-1 bg-[#050714] border border-[#CFCBBF]/40 text-[#CFCBBF]">
                ◈ REPORT ONLY WHAT OUR OWN TRIALS DEMONSTRATE
              </span>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              {[
                {
                  st: 'STAGE 01',
                  title: 'Trajectory-Only Baseline',
                  desc: 'Train baseline VLAM on robotic trajectory data alone via teleoperated master–puppet ALOHA demonstrations.'
                },
                {
                  st: 'STAGE 02',
                  title: 'Biosignal Ablation Study',
                  desc: 'Add EMG, EEG, and eye-gaze individually and in combination to test trajectory accuracy gains over baseline.'
                },
                {
                  st: 'STAGE 03',
                  title: 'Distraction & Pose Trials',
                  desc: 'Evaluate models across varied target positions, repeated trials, and controlled visual/operator distraction levels.'
                },
                {
                  st: 'STAGE 04',
                  title: 'Spinning-Platform Rig',
                  desc: 'Mount ALOHA on safety-limited spinning platform to test mock satellite electrical, fuel, tool & solar tasks.'
                }
              ].map((s, idx) => {
                const active = activeValidationStage === idx;
                return (
                  <button
                    key={s.st}
                    onClick={() => setActiveValidationStage(idx)}
                    className={`text-left p-4 border transition-all space-y-2 ${
                      active
                        ? 'bg-[#313E5E]/75 border-[#CFCBBF]'
                        : 'bg-[#050714]/60 border-[#6A717B]/25 hover:bg-[#1B2340]/50'
                    }`}
                  >
                    <div className="font-tech text-[10px] tracking-[0.2em] text-[#CFCBBF]">◈ {s.st}</div>
                    <div className="font-orbitron text-xs font-bold tracking-[0.05em] uppercase text-[#CFCBBF]">
                      {s.title}
                    </div>
                    <p className="text-xs text-[#EFECE4]/75 leading-relaxed">{s.desc}</p>
                  </button>
                );
              })}
            </div>

            {/* 5 Proposed Quantitative Metrics */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
              {[
                '01. Task Success Rate',
                '02. Trajectory Accuracy Under Distraction',
                '03. Repair Completion Time',
                '04. Astronaut EVA Hours Reduced',
                '05. % Tasks Without Human Intervention'
              ].map((metric) => (
                <div
                  key={metric}
                  className="px-3.5 py-3 bg-[#050714]/75 border border-[#6A717B]/30 font-tech text-[10px] tracking-[0.12em] uppercase text-[#CFCBBF]"
                >
                  {metric}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            6-SLOT PROTOTYPE, HARDWARE & PRESENTATION MEDIA GALLERY
        =================================================================== */}
        <section id="gallery" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#6A717B]/25 pb-5">
            <div className="flex-1">
              <SectionEyebrow
                glyph={GlyphTelemetryGate}
                code="DEDICATED PICTURE SPACES // HARDWARE, RIG & PITCH GRAPHICS"
              />
              <h2 className="font-orbitron text-2xl sm:text-3xl font-bold tracking-[0.08em] text-[#CFCBBF] mt-1.5 uppercase">
                Prototype &amp; Visual Artifact Gallery (6 Slots)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                onClick={() => setEditMediaMode(!editMediaMode)}
                className="px-3.5 py-2 bg-[#1B2340]/70 hover:bg-[#313E5E] border border-[#6A717B]/45 font-tech text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF] flex items-center gap-1.5"
              >
                <GlyphTelemetryGate className="w-3.5 h-3.5" />
                <span>{editMediaMode ? 'SWITCH TO JUDGE VIEW' : 'UPLOAD / EDIT PHOTOS'}</span>
              </button>
              {editMediaMode && (
                <button
                  onClick={() => setExportModalOpen(true)}
                  className="px-3.5 py-2 bg-[#CFCBBF] text-[#050714] font-orbitron font-bold text-[10px] tracking-[0.16em] uppercase flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>SAVE CONFIG</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallerySlots.map((slot) => (
              <div
                key={slot.id}
                className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-4 flex flex-col justify-between space-y-3.5 hover:border-[#CFCBBF]/45 transition-all"
              >
                <HudCornerTicks />
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 bg-[#050714] border border-[#6A717B]/35 text-[#CFCBBF]">
                    ◈ {slot.badge}
                  </span>
                  {slot.imageUrl && (
                    <button
                      onClick={() => setLightboxItem(slot)}
                      className="font-tech text-[10px] tracking-[0.15em] uppercase text-[#6A717B] hover:text-[#CFCBBF] flex items-center gap-1"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>ZOOM</span>
                    </button>
                  )}
                </div>

                <div className="relative w-full aspect-[16/10] bg-[#050714] border border-[#6A717B]/30 overflow-hidden flex items-center justify-center group">
                  {slot.imageUrl ? (
                    <img
                      src={slot.imageUrl}
                      alt={slot.title}
                      onClick={() => setLightboxItem(slot)}
                      className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="p-5 text-center space-y-2.5">
                      <div className="w-10 h-10 mx-auto bg-[#1B2340] border border-[#6A717B]/40 flex items-center justify-center text-[#CFCBBF]">
                        <GlyphHexCluster className="w-4 h-4" />
                      </div>
                      <p className="text-xs text-[#6A717B] leading-relaxed">
                        Image slot ready for <strong className="text-[#CFCBBF] font-normal">{slot.title}</strong>
                      </p>
                      {editMediaMode && (
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <label className="px-3 py-1.5 bg-[#CFCBBF] text-[#050714] font-mono font-semibold text-[10px] tracking-[0.16em] uppercase cursor-pointer flex items-center gap-1">
                            <Upload className="w-3 h-3" />
                            <span>UPLOAD</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageFileSelect(e, (url) => handleGallerySlotUpdate(slot.id, { imageUrl: url }))
                              }
                            />
                          </label>
                          <button
                            onClick={() => {
                              setEditingSlotId(slot.id);
                              setTempUrlInput(slot.imageUrl || '');
                            }}
                            className="px-3 py-1.5 bg-[#313E5E] text-[#CFCBBF] border border-[#6A717B]/45 font-mono text-[10px] tracking-[0.16em] uppercase"
                          >
                            URL
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="font-orbitron text-xs font-bold tracking-[0.06em] uppercase text-[#CFCBBF]">
                    {slot.title}
                  </h3>
                  {editMediaMode ? (
                    <input
                      type="text"
                      value={slot.caption}
                      onChange={(e) => handleGallerySlotUpdate(slot.id, { caption: e.target.value })}
                      className="w-full px-2.5 py-1.5 bg-[#050714] border border-[#6A717B]/40 text-xs text-[#EFECE4]"
                    />
                  ) : (
                    <p className="text-xs text-[#EFECE4]/75 leading-relaxed">{slot.caption}</p>
                  )}

                  {editMediaMode && slot.imageUrl && (
                    <div className="flex items-center justify-between pt-1 font-mono text-[10px] uppercase">
                      <label className="px-2.5 py-1 bg-[#313E5E] text-[#CFCBBF] cursor-pointer">
                        REPLACE
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageFileSelect(e, (url) => handleGallerySlotUpdate(slot.id, { imageUrl: url }))
                          }
                        />
                      </label>
                      <button
                        onClick={() => {
                          setEditingSlotId(slot.id);
                          setTempUrlInput(slot.imageUrl || '');
                        }}
                        className="text-[#CFCBBF] underline"
                      >
                        EDIT URL
                      </button>
                      <button
                        onClick={() => handleGallerySlotUpdate(slot.id, { imageUrl: '' })}
                        className="text-[#6A717B] hover:text-[#CFCBBF]"
                      >
                        CLEAR
                      </button>
                    </div>
                  )}

                  {editMediaMode && editingSlotId === slot.id && (
                    <div className="flex gap-1.5 pt-1">
                      <input
                        type="text"
                        value={tempUrlInput}
                        onChange={(e) => setTempUrlInput(e.target.value)}
                        placeholder="https://..."
                        className="flex-1 px-2.5 py-1.5 bg-[#050714] border border-[#6A717B]/45 text-xs text-[#EFECE4]"
                      />
                      <button
                        onClick={() => {
                          handleGallerySlotUpdate(slot.id, { imageUrl: tempUrlInput });
                          setEditingSlotId(null);
                        }}
                        className="px-3 py-1.5 bg-[#CFCBBF] text-[#050714] font-mono font-semibold text-[10px] uppercase"
                      >
                        SAVE
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            OPPORTUNITY, MARKET FORECASTS & COMPETITION (市场与竞争)
        =================================================================== */}
        <section id="opportunity" className="scroll-mt-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#6A717B]/25 pb-5">
            <div className="w-full">
              <SectionEyebrow
                glyph={GlyphRadarArc}
                code="SECTIONS 03, 06 & 07 // OPPORTUNITY, MARKET & COMPETITION"
                rightTag="IOS FORECASTS: $2.4B–$9.8B"
              />
              <h2 className="font-orbitron text-2xl sm:text-3xl font-bold tracking-[0.08em] text-[#CFCBBF] mt-1.5 uppercase">
                Dual Orbital Pain Points &amp; Multi-Billion Servicing Forecasts
              </h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Dual Pain Points */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <div className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 space-y-3">
                <HudCornerTicks />
                <span className="font-tech text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-[#313E5E] text-[#CFCBBF]">
                  PAIN POINT 01 // CREW &amp; LATENCY
                </span>
                <h3 className="font-orbitron text-base font-bold tracking-[0.05em] uppercase text-[#CFCBBF]">
                  Hazardous EVAs &amp; Teleop Delay
                </h3>
                <p className="text-xs sm:text-sm text-[#EFECE4]/80 leading-relaxed">
                  Astronauts working outside spacecraft face ionizing radiation, pressurized-suit strain, and microgravity risks. Ground-teleoperated robots reduce direct human exposure but remain bottlenecked by communication delays and continuous manual operator attention.
                </p>
              </div>

              <div className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 space-y-3">
                <HudCornerTicks />
                <span className="font-tech text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-[#313E5E] text-[#CFCBBF]">
                  PAIN POINT 02 // ORBITAL WASTE
                </span>
                <h3 className="font-orbitron text-base font-bold tracking-[0.05em] uppercase text-[#CFCBBF]">
                  Disposable Satellite Replacement
                </h3>
                <p className="text-xs sm:text-sm text-[#EFECE4]/80 leading-relaxed">
                  When a satellite suffers component failure or runs out of fuel, it is routinely abandoned and replaced—driving up manufacturing and launch demand while adding hazardous orbital debris.
                </p>
              </div>

              <div className="sm:col-span-2 bg-[#1B2340]/55 backdrop-blur-xl border-l-2 border-[#CFCBBF] p-6 space-y-2">
                <div className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#CFCBBF] flex items-center gap-2">
                  <GlyphOrbitalVector className="w-3.5 h-3.5" />
                  <span>SPECIALIST ECOSYSTEM POSITIONING</span>
                </div>
                <p className="text-xs sm:text-sm text-[#EFECE4]/85 leading-relaxed">
                  Rather than building spacecraft, Team Embodied AI supplies an <strong className="text-[#CFCBBF]">intelligent software control layer and trained robotic skills</strong> that integrate with existing robotic arms and servicing vehicles—allowing us to partner with established aerospace players instead of competing head-on in hardware capex.
                </p>
              </div>
            </div>

            {/* Market Growth Bars */}
            <div className="relative lg:col-span-5 bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 flex flex-col justify-between space-y-5">
              <HudCornerTicks />
              <div>
                <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#6A717B] flex items-center gap-1.5">
                  <GlyphPulseSigil className="w-3.5 h-3.5 text-[#CFCBBF]" /> INDEPENDENT MARKET ESTIMATES
                </span>
                <h3 className="font-orbitron text-lg font-bold tracking-[0.06em] uppercase text-[#CFCBBF] mt-1">
                  In-Orbit Servicing Expansion
                </h3>
              </div>

              <div className="space-y-4 font-tech">
                <div className="p-3.5 bg-[#050714]/65 border border-[#6A717B]/25 space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#EFECE4]">2026 → 2036 (15.1% CAGR)</span>
                    <span className="font-orbitron text-[#CFCBBF] font-bold">$2.4B → $9.8B</span>
                  </div>
                  <div className="w-full h-2 bg-[#1B2340]">
                    <div className="h-full w-[88%] bg-[#CFCBBF]" />
                  </div>
                </div>

                <div className="p-3.5 bg-[#050714]/65 border border-[#6A717B]/25 space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#EFECE4]">ON-ORBIT SERVICING (2026 → 2033)</span>
                    <span className="font-orbitron text-[#CFCBBF] font-bold">$3.1B → $6.7B</span>
                  </div>
                  <div className="w-full h-2 bg-[#1B2340]">
                    <div className="h-full w-[70%] bg-[#8E97A4]" />
                  </div>
                </div>

                <div className="p-3.5 bg-[#050714]/65 border border-[#6A717B]/25 space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#EFECE4]">NOVASPACE 10-YR CUMULATIVE</span>
                    <span className="font-orbitron text-[#CFCBBF] font-bold">~$3.0B ($1.2B REFUEL)</span>
                  </div>
                  <div className="w-full h-2 bg-[#1B2340]">
                    <div className="h-full w-[56%] bg-[#313E5E] border-r-2 border-[#CFCBBF]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Competition Matrix Table */}
          <div id="market" className="scroll-mt-24 space-y-5">
            <div className="relative bg-[#1B2340]/40 backdrop-blur-xl border border-[#6A717B]/30 overflow-hidden">
              <HudCornerTicks />
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[780px]">
                  <thead>
                    <tr className="border-b border-[#6A717B]/35 bg-[#050714]/80 font-tech text-[10px] tracking-[0.2em] uppercase text-[#6A717B]">
                      <th className="py-4 px-5">◈ APPROACH / INDUSTRY PLAYER</th>
                      <th className="py-4 px-4">PRIMARY FOCUS</th>
                      <th className="py-4 px-4">LATENCY &amp; AUTONOMY</th>
                      <th className="py-4 px-4">HUMAN-INTENT SIGNALS</th>
                      <th className="py-4 px-5">CANDID LIMITATIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#6A717B]/20 text-xs sm:text-sm">
                    {COMPETITORS.map((row) => (
                      <tr
                        key={row.name}
                        className={row.highlight ? 'bg-[#313E5E]/45' : 'hover:bg-[#1B2340]/40'}
                      >
                        <td className="py-4 px-5 font-medium text-[#CFCBBF]">
                          <div className="flex items-center gap-2">
                            {row.highlight && <GlyphStarCompass className="w-3.5 h-3.5 text-[#CFCBBF] shrink-0" />}
                            <span className={row.highlight ? 'font-orbitron text-xs font-bold tracking-wider uppercase' : ''}>
                              {row.name}
                            </span>
                          </div>
                          <div className="font-tech text-[10px] text-[#6A717B] mt-0.5">{row.partnerMode}</div>
                        </td>
                        <td className="py-4 px-4 text-[#EFECE4]/85">{row.focus}</td>
                        <td className="py-4 px-4 text-[#EFECE4]/85">{row.latency}</td>
                        <td className="py-4 px-4">
                          <span
                            className={`inline-block px-2.5 py-1 font-tech text-[10px] ${
                              row.highlight
                                ? 'bg-[#CFCBBF] text-[#050714] font-bold'
                                : 'bg-[#050714]/65 text-[#6A717B] border border-[#6A717B]/30'
                            }`}
                          >
                            {row.intent}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-xs text-[#EFECE4]/75">{row.limitation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Candid Concept-Stage Disadvantages Strip */}
            <div className="p-5 bg-[#1B2340]/35 border border-[#6A717B]/35 flex flex-col sm:flex-row items-start gap-4">
              <AlertTriangle className="w-5 h-5 text-[#CFCBBF] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#EFECE4]/85 space-y-1">
                <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#CFCBBF]">
                  CANDID ASSESSMENT OF CURRENT DISADVANTAGES
                </div>
                <p className="leading-relaxed">
                  Our orbital application is currently untested and requires rigorous safety validation before deployment; EMG and EEG sensors are sensitive to skin-contact quality and calibration; and established players (Northrop Grumman, Astroscale, GITAI, Orbit Fab, Infinite Orbits) hold flight heritage, capital, and insurer trust—motivating our staged research-pilot and software-licensing entry strategy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            GO-TO-MARKET, SOFTWARE BUSINESS MODEL & HK$3–5M FUNDRAISING
        =================================================================== */}
        <section id="roadmap" className="scroll-mt-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#6A717B]/25 pb-5">
            <div className="w-full">
              <SectionEyebrow
                glyph={GlyphChevronMatrix}
                code="SECTIONS 08, 09 & 10 // GO-TO-MARKET, BUSINESS MODEL & FUNDRAISING"
                rightTag="SOFTWARE-FIRST LICENSING • HK$3–5M"
              />
              <h2 className="font-orbitron text-2xl sm:text-3xl font-bold tracking-[0.08em] text-[#CFCBBF] mt-1.5 uppercase">
                Partnership-Led Licensing &amp; HK$3–5M Seed Plan
              </h2>
            </div>
          </div>

          {/* 3-Stage Go-To-Market */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                stage: 'STAGE 01 // EARLY ADOPTERS',
                target: 'University Space Labs, Research Institutes & Space Startups',
                desc: 'Build safety credibility via ground microgravity-rig demonstrations, publications, and competitions. Offer discounted pilot licences in return for test data and validation feedback.'
              },
              {
                stage: 'STAGE 02 // OEM & SERVICING LICENSING',
                target: 'In-Orbit Servicing Companies & Robotic-Arm Manufacturers',
                desc: 'License the AI control software and trained skill packages for integration into third-party servicing platforms—avoiding spacecraft manufacturing capex.'
              },
              {
                stage: 'STAGE 03 // ORBITAL MISSIONS',
                target: 'Space Agencies & Commercial Satellite Constellations',
                desc: 'Deliver custom operator simulation training, software updates, and co-developed in-orbit demonstrations backed by insurer-grade safety evidence.'
              }
            ].map((g) => (
              <div key={g.stage} className="relative bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 space-y-3">
                <HudCornerTicks />
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#6A717B]">{g.stage}</span>
                  <GlyphOrbitalVector className="w-4 h-4 text-[#CFCBBF]" />
                </div>
                <h3 className="font-orbitron text-sm font-bold tracking-[0.05em] uppercase text-[#CFCBBF]">
                  {g.target}
                </h3>
                <p className="text-xs sm:text-sm text-[#EFECE4]/80 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>

          {/* Business Model + HK$3-5M Fundraising */}
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left 6 Cols: Software-First Business Model */}
            <div className="relative lg:col-span-6 bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 sm:p-7 space-y-5">
              <HudCornerTicks />
              <div className="flex items-center justify-between border-b border-[#6A717B]/25 pb-3.5">
                <h3 className="font-orbitron text-base sm:text-lg font-bold tracking-[0.06em] uppercase text-[#CFCBBF] flex items-center gap-2">
                  <GlyphHexCluster className="w-5 h-5 text-[#CFCBBF]" />
                  <span>Software-First Business Model</span>
                </h3>
                <span className="font-tech text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 bg-[#313E5E] text-[#CFCBBF]">
                  EXPANDING GROSS MARGINS
                </span>
              </div>

              <div className="p-4 bg-[#050714]/70 border-l-2 border-[#CFCBBF] text-xs sm:text-sm text-[#EFECE4]/90">
                <strong className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF] block mb-1">
                  UNIT OF SALE
                </strong>
                One annual deployment licence for a single robotic platform (priced at a safety-critical premium), plus separate fees per task-specific skill package and integration engineering.
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-[#050714]/55 border border-[#6A717B]/25 space-y-2">
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF]">
                    4 REVENUE STREAMS
                  </div>
                  <ul className="space-y-1.5 text-[#EFECE4]/85">
                    <li>01. Annual AI Control Layer Licences</li>
                    <li>02. Task Skill Packages (Tools, Electrical, Fuel, Solar)</li>
                    <li>03. Paid Pilot &amp; Integration Services</li>
                    <li>04. Early Research Partnerships &amp; Grants</li>
                  </ul>
                </div>

                <div className="p-4 bg-[#050714]/55 border border-[#6A717B]/25 space-y-2">
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A717B]">
                    PRIMARY COST DRIVERS
                  </div>
                  <ul className="space-y-1.5 text-[#EFECE4]/80">
                    <li>• Engineering &amp; Research Staff (#1)</li>
                    <li>• Teleop Data Collection &amp; Biosensors</li>
                    <li>• GPU Compute (VLAM Fine-Tuning)</li>
                    <li>• Spinning-Rig &amp; Space Safety Validation</li>
                  </ul>
                </div>
              </div>

              <p className="text-xs text-[#EFECE4]/75 leading-relaxed">
                <strong className="text-[#CFCBBF]">Unit Economics:</strong> Marginal software reproduction cost is near zero; as reusable pretrained VLAM models accumulate, per-customer fine-tuning effort shrinks and margins expand.
              </p>
            </div>

            {/* Right 6 Cols: HK$3–5M 2-Year Fundraising Plan */}
            <div className="relative lg:col-span-6 bg-[#1B2340]/45 backdrop-blur-xl border border-[#6A717B]/30 p-6 sm:p-7 space-y-5">
              <HudCornerTicks />
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#6A717B]/25 pb-3.5">
                <div>
                  <h3 className="font-orbitron text-base sm:text-lg font-bold tracking-[0.06em] uppercase text-[#CFCBBF]">
                    2-Year Capital Target: HK$3M – 5M
                  </h3>
                  <p className="font-tech text-[10px] tracking-[0.15em] uppercase text-[#6A717B] mt-0.5">
                    24-MONTH PLANNING ALLOCATION
                  </p>
                </div>
                <span className="font-orbitron text-[10px] tracking-[0.16em] uppercase px-3 py-1 bg-[#CFCBBF] text-[#050714] font-bold">
                  SEED &amp; GRANTS
                </span>
              </div>

              {/* Segmented Monochrome Andromeda Bar */}
              <div className="w-full h-4 bg-[#050714] border border-[#6A717B]/40 flex p-0.5 gap-0.5">
                {FUNDRAISING_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    style={{ width: `${item.pct}%`, backgroundColor: item.swatch }}
                    className="h-full"
                    title={`${item.label}: ${item.pct}%`}
                  />
                ))}
              </div>

              <div className="space-y-2">
                {FUNDRAISING_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between text-xs px-3 py-2 bg-[#050714]/60 border border-[#6A717B]/20"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 shrink-0 border border-[#CFCBBF]/30" style={{ backgroundColor: item.swatch }} />
                      <span className="text-[#EFECE4]/90">{item.label}</span>
                    </div>
                    <div className="font-mono text-[11px] shrink-0">
                      <span className="text-[#CFCBBF] font-semibold">{item.pct}%</span>
                      <span className="text-[#6A717B] ml-2 hidden sm:inline">({item.hkd})</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[10px] tracking-[0.12em] uppercase">
                {[
                  '01. Univ & Comp Grants',
                  '02. HK Gov I&T Grants',
                  '03. Agency R&D Pilots',
                  '04. Deep-Tech Seed VCs'
                ].map((src) => (
                  <div key={src} className="p-2.5 bg-[#050714]/75 border border-[#6A717B]/30 text-[#CFCBBF]">
                    {src}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* References & Optional Attachments Quick Access Strip */}
          <div className="relative bg-[#1B2340]/35 border border-[#6A717B]/30 p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <HudCornerTicks />
            <div className="space-y-1">
              <span className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#6A717B]">
                INNOVATION BRIEF ATTACHMENTS // CITATIONS &amp; ENGINEERING SCHEMATICS
              </span>
              <h3 className="font-orbitron text-base font-bold tracking-[0.06em] uppercase text-[#CFCBBF]">
                Reference Bibliography &amp; 2 Supplementary Judge Attachments
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => {
                  setBriefTab('references');
                  setBriefDrawerOpen(true);
                }}
                className="px-4 py-2.5 bg-[#1B2340] hover:bg-[#313E5E] border border-[#6A717B]/45 font-tech text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF] flex items-center gap-2"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>VIEW REFERENCES</span>
              </button>
              <button
                onClick={() => setAttachmentModal('blueprint')}
                className="px-4 py-2.5 bg-[#313E5E] hover:bg-[#313E5E]/80 border border-[#CFCBBF]/35 font-tech text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF] flex items-center gap-2"
              >
                <GlyphHexCluster className="w-3.5 h-3.5" />
                <span>ATTACHMENT 01: VLAM SHEET</span>
              </button>
              <button
                onClick={() => setAttachmentModal('rig')}
                className="px-4 py-2.5 bg-[#313E5E] hover:bg-[#313E5E]/80 border border-[#CFCBBF]/35 font-tech text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF] flex items-center gap-2"
              >
                <GlyphRadarArc className="w-3.5 h-3.5" />
                <span>ATTACHMENT 02: RIG SCHEMATIC</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          RUBRIC 04: DIRECT-LINK FOOTER WITH NOINDEX SEARCH PRIVACY TOGGLE
      ===================================================================== */}
      <footer className="relative z-10 border-t border-[#6A717B]/30 bg-[#050714]/95 py-10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <EmbodiedAIEmblem className="w-9 h-9 shrink-0" />
            <div>
              <div className="font-orbitron text-xs font-bold tracking-[0.14em] uppercase text-[#CFCBBF]">
                EMBODIED.AI — INCORPORATION OF EMBODIED AI &amp; VLAM FOR RADIATION-SAFE SATELLITE MAINTENANCE
              </div>
              <div className="font-tech text-[10px] tracking-[0.18em] uppercase text-[#6A717B] mt-1">
                SHANICE &amp; TIFFANY • CONRAD CHALLENGE CHINA • AEROSPACE &amp; AVIATION
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setNoindexEnabled(!noindexEnabled)}
              className="px-3.5 py-2 bg-[#1B2340]/50 hover:bg-[#1B2340] border border-[#6A717B]/40 font-tech text-[10px] tracking-[0.16em] uppercase text-[#CFCBBF] flex items-center gap-2"
              title="Conrad Requirement 4: Direct-link accessible while optionally hidden from search engines"
            >
              <span className={`w-2 h-2 ${noindexEnabled ? 'bg-[#CFCBBF]' : 'bg-[#6A717B]'}`} />
              <span>SEARCH INDEXING: {noindexEnabled ? 'HIDDEN (NOINDEX)' : 'PUBLIC'}</span>
            </button>
            <button
              onClick={() => setBrandModalOpen(true)}
              className="px-3.5 py-2 bg-[#313E5E]/70 hover:bg-[#313E5E] border border-[#6A717B]/45 font-tech text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF] flex items-center gap-1.5"
            >
              <GlyphStarCompass className="w-3.5 h-3.5" />
              <span>BRAND IDENTITY</span>
            </button>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          RUBRIC 03 MODAL: BRAND IDENTITY SYSTEM, FONTS, GLYPHS & 5 SWATCHES
      ===================================================================== */}
      {brandModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-[#050714] border border-[#CFCBBF]/45 p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <HudCornerTicks />
            <div className="flex items-start justify-between gap-4 border-b border-[#6A717B]/30 pb-4">
              <div>
                <span className="font-tech text-[10px] tracking-[0.22em] uppercase text-[#6A717B]">
                  RUBRIC REQUIREMENT 03 // BRAND IDENTITY (品牌形象)
                </span>
                <h3 className="font-orbitron text-lg sm:text-xl font-bold tracking-[0.08em] text-[#CFCBBF] mt-1 uppercase">
                  EMBODIED.AI — Andromeda Sci-Fi Design System
                </h3>
              </div>
              <button
                onClick={() => setBrandModalOpen(false)}
                className="p-2 bg-[#1B2340] border border-[#6A717B]/40 text-[#CFCBBF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Emblem & Naming */}
            <div className="p-5 bg-[#1B2340]/45 border border-[#6A717B]/30 flex flex-col sm:flex-row items-center gap-5">
              <div className="p-4 bg-[#050714] border border-[#6A717B]/40 shrink-0">
                <EmbodiedAIEmblem className="w-16 h-16" />
              </div>
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="font-orbitron text-xs font-bold tracking-[0.16em] uppercase text-[#CFCBBF]">
                  TEAM EMBODIED AI • ARCHITECTURAL MARK
                </div>
                <p className="text-[#EFECE4]/80 leading-relaxed">
                  Unites an inclined Andromeda orbital trajectory, precision bimanual ALOHA gripper jaws, and an EMG/EEG physiological intent waveform inside a sharp technical frame.
                </p>
              </div>
            </div>

            {/* Exact 5-Color Andromeda Galaxy Palette with Click-to-Copy */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between font-tech text-[10px] tracking-[0.2em] uppercase text-[#6A717B]">
                <span>ANDROMEDA GALAXY 5-SWATCH PALETTE</span>
                <span>CLICK ANY SWATCH TO COPY HEX</span>
              </div>
              <div className="grid grid-cols-5 border border-[#6A717B]/40 overflow-hidden">
                {BRAND_PALETTE.map((sw) => (
                  <button
                    key={sw.hex}
                    onClick={() => copySwatchHex(sw.hex)}
                    className="text-left group focus:outline-none"
                    title={sw.role}
                  >
                    <div className="h-20 w-full transition-transform group-hover:scale-105" style={{ backgroundColor: sw.hex }} />
                    <div className="p-2.5 bg-[#1B2340]/60 border-t border-[#6A717B]/30">
                      <div className="font-tech text-[10px] font-bold text-[#CFCBBF]">
                        {copiedHex === sw.hex ? 'COPIED!' : sw.hex}
                      </div>
                      <div className="text-[10px] text-[#6A717B] truncate mt-0.5">{sw.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Arbitrary Sci-Fi & Orbital Telemetry Glyph Library Preview */}
            <div className="p-4 bg-[#1B2340]/35 border border-[#6A717B]/30 space-y-3">
              <div className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#CFCBBF]">
                CUSTOM ORBITAL &amp; MULTIMODAL TELEMETRY GLYPH SET
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {[
                  { G: GlyphStarCompass, lbl: 'STAR' },
                  { G: GlyphRadarArc, lbl: 'RADAR' },
                  { G: GlyphHexCluster, lbl: 'NODE' },
                  { G: GlyphPulseSigil, lbl: 'PULSE' },
                  { G: GlyphOrbitalVector, lbl: 'ORBIT' },
                  { G: GlyphTelemetryGate, lbl: 'GATE' },
                  { G: GlyphSensorGaze, lbl: 'GAZE' },
                  { G: GlyphSensorEEG, lbl: 'NEURAL' }
                ].map(({ G, lbl }) => (
                  <div
                    key={lbl}
                    className="p-2.5 bg-[#050714]/80 border border-[#6A717B]/35 flex flex-col items-center justify-center gap-1.5 text-[#CFCBBF]"
                  >
                    <G className="w-4 h-4" />
                    <span className="font-tech text-[8px] tracking-[0.16em] text-[#6A717B]">{lbl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Futuristic Aerospace Typography Stack & Voice */}
            <div className="p-4 bg-[#1B2340]/35 border border-[#6A717B]/30 space-y-2.5 text-xs text-[#EFECE4]/85">
              <div className="font-tech text-[10px] tracking-[0.2em] uppercase text-[#CFCBBF]">
                AEROSPACE TYPOGRAPHY STACK &amp; CANDID VOICE
              </div>
              <div className="grid sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-2.5 bg-[#050714]/70 border border-[#6A717B]/30">
                  <div className="font-orbitron text-xs font-bold tracking-[0.12em] text-[#CFCBBF]">ORBITRON / MICHROMA</div>
                  <div className="font-tech text-[10px] text-[#6A717B] mt-0.5">Monumental Hero, Headings &amp; KPIs</div>
                </div>
                <div className="p-2.5 bg-[#050714]/70 border border-[#6A717B]/30">
                  <div className="font-exo text-xs font-semibold text-[#CFCBBF]">Exo 2 Aerospace Sans</div>
                  <div className="font-tech text-[10px] text-[#6A717B] mt-0.5">High-Legibility Long-Form Brief Copy</div>
                </div>
                <div className="p-2.5 bg-[#050714]/70 border border-[#6A717B]/30">
                  <div className="font-tech text-xs text-[#CFCBBF]">SHARE TECH MONO</div>
                  <div className="font-tech text-[10px] text-[#6A717B] mt-0.5">HUD Coordinates, Nav &amp; Token Tags</div>
                </div>
              </div>
              <p className="pt-1">
                <strong className="text-[#CFCBBF]">Candid Scientific Voice:</strong> Grounded in real HKU InfoBodied AI Lab robotics and HKUST physics—transparently distinguishing completed terrestrial work from proposed 4-stage orbital-simulation validation.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          SUPPLEMENTARY VISUAL ATTACHMENTS MODAL (01 & 02)
      ===================================================================== */}
      {attachmentModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-[#050714] border border-[#CFCBBF]/45 p-6 sm:p-8 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#6A717B]/30 pb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#6A717B]">
                  {attachmentModal === 'blueprint' ? 'OPTIONAL ATTACHMENT 01' : 'OPTIONAL ATTACHMENT 02'}
                </span>
                <h3 className="text-lg sm:text-xl font-medium text-[#CFCBBF] mt-0.5">
                  {attachmentModal === 'blueprint'
                    ? '5-Stream Tokenization & OpenPI VLAM Control Sheet'
                    : 'Spinning-Platform Centripetal Microgravity Rig & Ablation Protocol'}
                </h3>
              </div>
              <button
                onClick={() => setAttachmentModal(null)}
                className="p-2 bg-[#1B2340] border border-[#6A717B]/40 text-[#CFCBBF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {attachmentModal === 'blueprint' ? (
              <div className="space-y-4">
                <svg viewBox="0 0 680 280" className="w-full h-auto bg-[#050714] border border-[#6A717B]/35 p-3">
                  {[
                    { y: 22, label: 'RGB-D CAMERA VISION', tok: 'Visual Patch Tokens' },
                    { y: 72, label: 'EYE TRACKER GAZE', tok: 'Spatial Saliency Tokens' },
                    { y: 122, label: 'ALOHA TRAJECTORIES', tok: '6-DoF Kinematic Tokens' },
                    { y: 172, label: 'FOREARM EMG SENSORS', tok: 'Muscle Force Tokens' },
                    { y: 222, label: 'SCALP EEG CAP', tok: 'Neural Focus Tokens' }
                  ].map((row) => (
                    <g key={row.label}>
                      <rect x="16" y={row.y} width="156" height="36" fill="#1B2340" stroke="#6A717B" />
                      <text x="94" y={row.y + 22} textAnchor="middle" fill="#CFCBBF" fontSize="9.5" fontFamily="monospace">
                        {row.label}
                      </text>
                      <line x1="172" y1={row.y + 18} x2="208" y2={row.y + 18} stroke="#CFCBBF" strokeWidth="1.5" />
                      <rect x="208" y={row.y} width="152" height="36" fill="#313E5E" stroke="#CFCBBF" strokeOpacity="0.6" />
                      <text x="284" y={row.y + 22} textAnchor="middle" fill="#EFECE4" fontSize="9.5">
                        {row.tok}
                      </text>
                      <line x1="360" y1={row.y + 18} x2="408" y2="140" stroke="#6A717B" strokeWidth="1.4" />
                    </g>
                  ))}
                  <rect x="408" y="74" width="132" height="132" fill="#1B2340" stroke="#CFCBBF" strokeWidth="1.8" />
                  <text x="474" y="118" textAnchor="middle" fill="#CFCBBF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    TRANSFORMER
                  </text>
                  <text x="474" y="136" textAnchor="middle" fill="#EFECE4" fontSize="10">
                    Multimodal Fusion
                  </text>
                  <text x="474" y="156" textAnchor="middle" fill="#6A717B" fontSize="9" fontFamily="monospace">
                    + TEXT PROMPT
                  </text>
                  <text x="474" y="174" textAnchor="middle" fill="#CFCBBF" fontSize="9" fontFamily="monospace">
                    OPENPI VLAM
                  </text>

                  <line x1="540" y1="140" x2="570" y2="140" stroke="#CFCBBF" strokeWidth="2" />
                  <rect x="570" y="96" width="96" height="88" fill="#CFCBBF" />
                  <text x="618" y="132" textAnchor="middle" fill="#050714" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                    ROS CONTROL
                  </text>
                  <text x="618" y="150" textAnchor="middle" fill="#050714" fontSize="9.5">
                    Next 6-DoF
                  </text>
                  <text x="618" y="165" textAnchor="middle" fill="#050714" fontSize="9.5">
                    Trajectory
                  </text>
                </svg>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-[#1B2340]/45 border border-[#6A717B]/30 space-y-1.5">
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF]">
                    CENTRIPETAL MICROGRAVITY APPROXIMATION
                  </div>
                  <p className="text-[#EFECE4]/80 leading-relaxed">
                    Controlled angular velocity generates lateral centripetal acceleration (Fc = mω²r), challenging the ALOHA arm and VLAM policy to compensate for continuous dynamic drift across mock satellite valves, solar hinges, and electrical modules.
                  </p>
                </div>
                <div className="p-4 bg-[#1B2340]/45 border border-[#6A717B]/30 space-y-1.5">
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CFCBBF]">
                    STANDARDIZED HKU-DERIVED TRIAL SOP
                  </div>
                  <p className="text-[#EFECE4]/80 leading-relaxed">
                    Pre-trial EMG/EEG electrode contact verification, eye-tracker calibration, mechanical speed-limit interlocks on the rotating platform, and strict Stage 1 vs. Stage 2 ablation benchmarks.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          FULLSCREEN LIGHTBOX MODAL FOR PHOTOS & SLIDES
      ===================================================================== */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-5xl w-full bg-[#050714] border border-[#CFCBBF]/45 p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-medium text-[#CFCBBF]">{lightboxItem.title}</h3>
                <p className="text-xs text-[#6A717B]">{lightboxItem.caption}</p>
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                className="p-2 bg-[#1B2340] border border-[#6A717B]/40 text-[#CFCBBF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black max-h-[75vh] flex items-center justify-center overflow-hidden">
              <img src={lightboxItem.imageUrl} alt={lightboxItem.title} className="max-h-[75vh] w-auto object-contain" />
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          EXPORT MEDIA_CONFIG MODAL
      ===================================================================== */}
      {exportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#050714] border border-[#CFCBBF]/45 p-6 sm:p-8 space-y-5 max-h-[90vh] flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#6A717B]">
                  PERMANENT MEDIA CONFIGURATION
                </span>
                <h3 className="text-xl font-light text-[#CFCBBF] mt-1 uppercase">
                  Copy &amp; Paste into Top of App.jsx
                </h3>
              </div>
              <button
                onClick={() => setExportModalOpen(false)}
                className="p-2 bg-[#1B2340] border border-[#6A717B]/40 text-[#CFCBBF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <pre className="flex-1 overflow-auto p-4 bg-[#1B2340]/35 border border-[#6A717B]/35 text-[11px] text-[#CFCBBF] font-mono leading-relaxed">
              {generatedConfigCode}
            </pre>

            <div className="flex justify-end">
              <button
                onClick={copyConfigToClipboard}
                className="px-5 py-2.5 bg-[#CFCBBF] text-[#050714] font-mono font-semibold text-[11px] tracking-[0.2em] uppercase flex items-center gap-2"
              >
                {copiedConfig ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedConfig ? 'COPIED MEDIA_CONFIG' : 'COPY MEDIA_CONFIG'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          FULL 10-SECTION INNOVATION BRIEF & REFERENCES SLIDE-OVER DRAWER
      ===================================================================== */}
      {briefDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end">
          <div className="w-full max-w-3xl bg-[#050714] border-l border-[#CFCBBF]/40 h-full flex flex-col shadow-2xl">
            <div className="p-6 border-b border-[#6A717B]/30 flex items-start justify-between gap-4">
              <div>
                <span className="font-tech text-[10px] tracking-[0.22em] uppercase text-[#6A717B]">
                  CONRAD CHALLENGE CHINA // INNOVATION STAGE BRIEF (创新简述)
                </span>
                <h3 className="font-orbitron text-lg sm:text-xl font-bold tracking-[0.06em] uppercase text-[#CFCBBF] mt-1">
                  Incorporation of Embodied AI and VLAM for Radiation-Safe Satellite Maintenance
                </h3>
              </div>
              <button
                onClick={() => setBriefDrawerOpen(false)}
                className="p-2 bg-[#1B2340] border border-[#6A717B]/40 text-[#CFCBBF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 pt-4 border-b border-[#6A717B]/25 flex gap-2">
              <button
                onClick={() => setBriefTab('sections')}
                className={`px-4 py-2 font-tech text-[11px] tracking-[0.18em] uppercase border-b-2 transition-all ${
                  briefTab === 'sections'
                    ? 'border-[#CFCBBF] text-[#CFCBBF] bg-[#1B2340]/50'
                    : 'border-transparent text-[#6A717B] hover:text-[#CFCBBF]'
                }`}
              >
                10 INNOVATION BRIEF SECTIONS
              </button>
              <button
                onClick={() => setBriefTab('references')}
                className={`px-4 py-2 font-tech text-[11px] tracking-[0.18em] uppercase border-b-2 transition-all ${
                  briefTab === 'references'
                    ? 'border-[#CFCBBF] text-[#CFCBBF] bg-[#1B2340]/50'
                    : 'border-transparent text-[#6A717B] hover:text-[#CFCBBF]'
                }`}
              >
                REFERENCE ATTACHMENT
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {briefTab === 'sections' ? (
                FULL_BRIEF_SECTIONS.map((sec) => (
                  <div
                    key={sec.num}
                    className="relative p-5 bg-[#1B2340]/35 border border-[#6A717B]/30 space-y-3"
                  >
                    <HudCornerTicks />
                    <div className="flex items-center justify-between border-b border-[#6A717B]/25 pb-2.5">
                      <span className="font-orbitron text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#CFCBBF]">
                        {sec.num}. {sec.title}
                      </span>
                      <span className="font-tech text-[10px] tracking-[0.18em] uppercase text-[#6A717B]">
                        {sec.words}
                      </span>
                    </div>
                    <div className="space-y-3 text-xs sm:text-sm text-[#EFECE4]/85 leading-relaxed whitespace-pre-line">
                      {sec.content}
                    </div>
                  </div>
                ))
              ) : (
                <div className="relative p-6 bg-[#1B2340]/35 border border-[#6A717B]/30 space-y-4 text-xs sm:text-sm text-[#EFECE4]/85">
                  <HudCornerTicks />
                  <div className="font-orbitron text-sm font-bold tracking-[0.08em] uppercase text-[#CFCBBF]">
                    Reference Attachment — Citable Research &amp; Industry Sources
                  </div>
                  <ul className="space-y-3 list-decimal pl-5 leading-relaxed">
                    <li>
                      <strong className="text-[#CFCBBF]">ALOHA Bimanual Teleoperation Platform:</strong> Zhao, T. Z., et al. &ldquo;Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware.&rdquo; <em>Robotics: Science and Systems (RSS)</em>.
                    </li>
                    <li>
                      <strong className="text-[#CFCBBF]">OpenPI Vision-Language-Action Framework:</strong> Physical Intelligence (open-source VLA fine-tuning repository &amp; pretrained policy weights for robotic manipulation).
                    </li>
                    <li>
                      <strong className="text-[#CFCBBF]">HKU InfoBodied AI Lab Foundation:</strong> Multimodal robotic manipulation &amp; assistive handover workflows under Professor Yang Yanchao, The University of Hong Kong.
                    </li>
                    <li>
                      <strong className="text-[#CFCBBF]">Orbital Debris &amp; EVA Radiation Risk:</strong> ESA Space Debris Office &amp; NASA Extravehicular Activity radiation exposure assessments (orbital velocities up to 15 km/s; hundreds of millions of sub-cm debris fragments).
                    </li>
                    <li>
                      <strong className="text-[#CFCBBF]">In-Orbit Servicing Market Forecasts:</strong> Industry estimates valuing on-orbit servicing at USD 2.4B–3.18B in 2026 (growing to USD 6.7B by 2033 / USD 9.8B by 2036 at 15.1% CAGR) and Novaspace 10-year cumulative IOS revenue projections (~USD 3B total; USD 1.2B satellite refuelling segment).
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}