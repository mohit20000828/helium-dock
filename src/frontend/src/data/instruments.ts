import type { Instrument } from "../types";

export const INSTRUMENTS: Instrument[] = [
  {
    id: "harmonium",
    name: "Harmonium",
    emoji: "🎹",
    description:
      "The soul of Indian classical music. Play authentic harmonium with bellows-driven reeds and rich tonal character.",
    category: "classical",
  },
  {
    id: "tabla",
    name: "Tabla",
    emoji: "🥁",
    description:
      "The rhythmic heartbeat of Hindustani music. Master bayan and dayan with responsive touch pads and authentic timbre.",
    category: "percussion",
  },
  {
    id: "tanpura",
    name: "Tanpura",
    emoji: "🪕",
    description:
      "The eternal drone of Indian classical music. Continuous resonant strings to set your melodic foundation.",
    category: "string",
  },
  {
    id: "piano",
    name: "Piano",
    emoji: "🎹",
    description:
      "A full 88-key grand piano simulation with velocity sensitivity and sustain pedal support.",
    category: "classical",
  },
  {
    id: "drum-pad",
    name: "Drum Pad",
    emoji: "🥁",
    description:
      "16-pad beat machine inspired by classic MPC. Create beats, loops, and electronic rhythms with ease.",
    category: "percussion",
  },
  {
    id: "guitar",
    name: "Guitar",
    emoji: "🎸",
    description:
      "Acoustic and electric guitar with chord shapes, strumming patterns, and single-note picking.",
    category: "string",
  },
  {
    id: "synth",
    name: "Synth",
    emoji: "🎷",
    description:
      "Polyphonic synthesizer with waveform selection, filter controls, and expressive modulation.",
    category: "electronic",
  },
  {
    id: "voice-trainer",
    name: "Voice Trainer",
    emoji: "🎤",
    description:
      "Guided vocal exercises with pitch detection, sargam visualization, and breathing guides.",
    category: "voice",
  },
  {
    id: "raga-trainer",
    name: "Raga Trainer",
    emoji: "🎼",
    description:
      "Explore 72 parent ragas with scale visualization, characteristic phrases, and practice loops.",
    category: "classical",
  },
];
