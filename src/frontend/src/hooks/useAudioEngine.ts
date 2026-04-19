import { useCallback, useRef } from "react";
import * as Tone from "tone";

type SynthInstance =
  | Tone.PolySynth
  | Tone.Synth
  | Tone.MembraneSynth
  | Tone.PluckSynth
  | Tone.FMSynth;

const CDN_BASE =
  "https://cdn.jsdelivr.net/gh/nbrosowsky/tonejs-instruments@v1.0.1/samples/";

let audioStarted = false;

export function useAudioEngine() {
  const reverbRef = useRef<Tone.Reverb | null>(null);

  const startAudio = useCallback(async () => {
    if (!audioStarted) {
      await Tone.start();
      audioStarted = true;
    }
  }, []);

  /** Generic poly synth (triangle wave, medium envelope) */
  const createSynth = useCallback((): Tone.PolySynth => {
    return new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "triangle" },
      envelope: { attack: 0.02, decay: 0.1, sustain: 0.5, release: 0.8 },
    }).toDestination();
  }, []);

  /** Harmonium — FMSynth: reedy, organic, bellows-driven tone */
  const createHarmoniumSynth = useCallback((): Tone.PolySynth<Tone.FMSynth> => {
    return new Tone.PolySynth(Tone.FMSynth, {
      harmonicity: 3,
      modulationIndex: 4,
      oscillator: { type: "triangle" },
      modulation: { type: "sine" },
      envelope: { attack: 0.04, decay: 0.15, sustain: 0.85, release: 0.7 },
      modulationEnvelope: {
        attack: 0.02,
        decay: 0.2,
        sustain: 0.5,
        release: 0.5,
      },
    }).toDestination();
  }, []);

  /** Tanpura drone — FMSynth with slow attack, long release, rich harmonics */
  const createTanpuraSynth = useCallback((): Tone.PolySynth<Tone.FMSynth> => {
    return new Tone.PolySynth(Tone.FMSynth, {
      harmonicity: 1.5,
      modulationIndex: 2,
      oscillator: { type: "sine" },
      modulation: { type: "sine" },
      envelope: { attack: 2, decay: 0.5, sustain: 1, release: 4 },
      modulationEnvelope: {
        attack: 1,
        decay: 0.5,
        sustain: 0.8,
        release: 3,
      },
    }).toDestination();
  }, []);

  /**
   * Tabla — MembraneSynth with snap distortion for membrane punch.
   * Each hit is a dedicated synth to allow polyphony-like rapid hits.
   */
  const createTablaSynth = useCallback((): Tone.MembraneSynth => {
    const distortion = new Tone.Distortion(0.08).toDestination();
    const synth = new Tone.MembraneSynth({
      pitchDecay: 0.08,
      octaves: 10,
      envelope: { attack: 0.001, decay: 0.5, sustain: 0.01, release: 0.3 },
    }).connect(distortion);
    return synth;
  }, []);

  /** Drum — legacy MembraneSynth for fallback */
  const createMembraneSynth = useCallback((): Tone.MembraneSynth => {
    return new Tone.MembraneSynth({
      pitchDecay: 0.08,
      octaves: 6,
      envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 0.1 },
    }).toDestination();
  }, []);

  const createPluckSynth = useCallback((): Tone.PluckSynth => {
    return new Tone.PluckSynth({
      attackNoise: 1,
      dampening: 4000,
      resonance: 0.98,
    }).toDestination();
  }, []);

  const createDroneSynth = useCallback((): Tone.PolySynth => {
    return new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "sine" },
      envelope: { attack: 1.5, decay: 0, sustain: 1, release: 2 },
    }).toDestination();
  }, []);

  const createReverb = useCallback((intensity: number): Tone.Reverb => {
    const reverb = new Tone.Reverb({
      decay: 2 + intensity * 6,
      wet: intensity,
      preDelay: 0.01,
    }).toDestination();
    reverbRef.current = reverb;
    return reverb;
  }, []);

  /**
   * Create a Tone.Sampler backed by CDN audio files.
   * @param folder  CDN subfolder, e.g. "piano" or "guitar-acoustic"
   * @param noteMap Map of note names to filenames (without extension)
   * @param onload  Called when all samples finish loading
   * @param onerror Called if loading fails
   */
  const createCDNSampler = useCallback(
    (
      folder: string,
      noteMap: Record<string, string>,
      onload?: () => void,
      onerror?: () => void,
    ): Tone.Sampler => {
      const urls: Record<string, string> = {};
      for (const [note, file] of Object.entries(noteMap)) {
        urls[note] = `${CDN_BASE}${folder}/${file}.mp3`;
      }
      const sampler = new Tone.Sampler({
        urls,
        onload,
        onerror,
      }).toDestination();
      return sampler;
    },
    [],
  );

  const createSampler = useCallback(
    (urls: Record<string, string>, onload?: () => void): Tone.Sampler => {
      return new Tone.Sampler({ urls, onload }).toDestination();
    },
    [],
  );

  const connectReverb = useCallback(
    (source: SynthInstance, intensity: number) => {
      const reverb = createReverb(intensity);
      reverb.ready.then(() => {
        source.connect(reverb);
      });
      return reverb;
    },
    [createReverb],
  );

  return {
    startAudio,
    createSynth,
    createHarmoniumSynth,
    createTanpuraSynth,
    createTablaSynth,
    createMembraneSynth,
    createPluckSynth,
    createDroneSynth,
    createReverb,
    createSampler,
    createCDNSampler,
    connectReverb,
  };
}
