import { useCallback, useRef } from "react";
import * as Tone from "tone";

type SynthInstance =
  | Tone.PolySynth
  | Tone.Synth
  | Tone.MembraneSynth
  | Tone.PluckSynth;

let audioStarted = false;

export function useAudioEngine() {
  const reverbRef = useRef<Tone.Reverb | null>(null);

  const startAudio = useCallback(async () => {
    if (!audioStarted) {
      await Tone.start();
      audioStarted = true;
    }
  }, []);

  const createSynth = useCallback((): Tone.PolySynth => {
    const synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "triangle" },
      envelope: { attack: 0.02, decay: 0.1, sustain: 0.5, release: 0.8 },
    }).toDestination();
    return synth;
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

  const createSampler = useCallback(
    (urls: Record<string, string>, onload?: () => void): Tone.Sampler => {
      const sampler = new Tone.Sampler({ urls, onload }).toDestination();
      return sampler;
    },
    [],
  );

  const createMembraneSynth = useCallback((): Tone.MembraneSynth => {
    const synth = new Tone.MembraneSynth({
      pitchDecay: 0.08,
      octaves: 6,
      envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 0.1 },
    }).toDestination();
    return synth;
  }, []);

  const createPluckSynth = useCallback((): Tone.PluckSynth => {
    const synth = new Tone.PluckSynth({
      attackNoise: 1,
      dampening: 4000,
      resonance: 0.98,
    }).toDestination();
    return synth;
  }, []);

  const createDroneSynth = useCallback((): Tone.PolySynth => {
    const synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "sine" },
      envelope: { attack: 1.5, decay: 0, sustain: 1, release: 2 },
    }).toDestination();
    return synth;
  }, []);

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
    createReverb,
    createSampler,
    createMembraneSynth,
    createPluckSynth,
    createDroneSynth,
    connectReverb,
  };
}
