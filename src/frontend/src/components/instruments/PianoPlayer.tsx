import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import * as Tone from "tone";
import { useAudioEngine } from "../../hooks/useAudioEngine";
import { ReverbControl } from "../ReverbControl";

const OCTAVES = [3, 4, 5];
const WHITE_NOTES = ["C", "D", "E", "F", "G", "A", "B"] as const;
const BLACK_MAP: Record<string, string | null> = {
  C: "C#",
  D: "D#",
  E: null,
  F: "F#",
  G: "G#",
  A: "A#",
  B: null,
};

/** Map note name to CDN filename (# → s) */
const PIANO_NOTE_MAP: Record<string, string> = {
  C3: "C3",
  "C#3": "Cs3",
  D3: "D3",
  "D#3": "Ds3",
  E3: "E3",
  F3: "F3",
  "F#3": "Fs3",
  G3: "G3",
  "G#3": "Gs3",
  A3: "A3",
  "A#3": "As3",
  B3: "B3",
  C4: "C4",
  "C#4": "Cs4",
  D4: "D4",
  "D#4": "Ds4",
  E4: "E4",
  F4: "F4",
  "F#4": "Fs4",
  G4: "G4",
  "G#4": "Gs4",
  A4: "A4",
  "A#4": "As4",
  B4: "B4",
  C5: "C5",
  "C#5": "Cs5",
  D5: "D5",
  "D#5": "Ds5",
  E5: "E5",
  F5: "F5",
  "F#5": "Fs5",
  G5: "G5",
  "G#5": "Gs5",
  A5: "A5",
};

export function PianoPlayer() {
  const { startAudio, createCDNSampler, createSynth, createReverb } =
    useAudioEngine();
  const samplerRef = useRef<Tone.Sampler | null>(null);
  const fallbackRef = useRef<Tone.PolySynth | null>(null);
  const reverbRef = useRef<Tone.Reverb | null>(null);
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());
  const [loadState, setLoadState] = useState<
    "idle" | "loading" | "ready" | "fallback"
  >("idle");

  useEffect(() => {
    return () => {
      samplerRef.current?.dispose();
      fallbackRef.current?.dispose();
      reverbRef.current?.dispose();
    };
  }, []);

  const initAudio = useCallback(async () => {
    await startAudio();
    if (samplerRef.current || fallbackRef.current) return;

    setLoadState("loading");
    samplerRef.current = createCDNSampler(
      "piano",
      PIANO_NOTE_MAP,
      () => setLoadState("ready"),
      () => {
        // Fallback to synth if CDN fails
        samplerRef.current?.dispose();
        samplerRef.current = null;
        fallbackRef.current = createSynth();
        setLoadState("fallback");
      },
    );
  }, [startAudio, createCDNSampler, createSynth]);

  const handleReverbChange = useCallback(
    (enabled: boolean, intensity: number) => {
      reverbRef.current?.dispose();
      const target = samplerRef.current ?? fallbackRef.current;
      if (enabled && target) {
        reverbRef.current = createReverb(intensity);
        target.connect(reverbRef.current);
      }
    },
    [createReverb],
  );

  const playNote = useCallback(
    async (note: string) => {
      await initAudio();
      setActiveKeys((p) => new Set(p).add(note));
      const player = samplerRef.current ?? fallbackRef.current;
      if (player instanceof Tone.Sampler) {
        if (player.loaded) player.triggerAttack(note);
      } else if (player instanceof Tone.PolySynth) {
        player.triggerAttack(note);
      }
    },
    [initAudio],
  );

  const releaseNote = useCallback((note: string) => {
    setActiveKeys((p) => {
      const n = new Set(p);
      n.delete(note);
      return n;
    });
    const player = samplerRef.current ?? fallbackRef.current;
    if (player instanceof Tone.Sampler) {
      if (player.loaded) player.triggerRelease(note);
    } else if (player instanceof Tone.PolySynth) {
      player.triggerRelease(note);
    }
  }, []);

  return (
    <div className="space-y-4" data-ocid="piano.player">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display font-semibold text-foreground">Piano</h2>
        <ReverbControl onReverbChange={handleReverbChange} />
        {loadState === "loading" && (
          <span
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
            data-ocid="piano.loading_state"
          >
            <Loader2 className="w-3 h-3 animate-spin" />
            Loading samples…
          </span>
        )}
        {loadState === "ready" && (
          <span
            className="text-xs text-accent/80"
            data-ocid="piano.success_state"
          >
            ● Real samples
          </span>
        )}
        {loadState === "fallback" && (
          <span
            className="text-xs text-muted-foreground"
            data-ocid="piano.error_state"
          >
            Synth mode
          </span>
        )}
      </div>

      <div className="overflow-x-auto pb-4">
        <div className="flex min-w-max select-none">
          {OCTAVES.flatMap((oct) =>
            WHITE_NOTES.map((key) => {
              const note = `${key}${oct}`;
              const blackNote = BLACK_MAP[key]
                ? `${BLACK_MAP[key]}${oct}`
                : null;
              return (
                <div key={note} className="relative">
                  <div
                    className={cn(
                      "w-11 h-40 border border-border/30 rounded-b-lg cursor-pointer transition-smooth shadow-music-key",
                      "bg-foreground/92 hover:bg-accent/25 active:bg-accent/50",
                      activeKeys.has(note) && "bg-accent/50 shadow-pad-press",
                    )}
                    onMouseDown={() => playNote(note)}
                    onMouseUp={() => releaseNote(note)}
                    onMouseLeave={() => releaseNote(note)}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      playNote(note);
                    }}
                    onTouchEnd={() => releaseNote(note)}
                    data-ocid={`piano.key.${note}`}
                  >
                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] text-background/50 font-mono">
                      {key}
                    </span>
                  </div>
                  {blackNote && (
                    <div
                      className={cn(
                        "absolute top-0 -right-3.5 z-10 w-7 h-24 rounded-b-sm cursor-pointer transition-smooth shadow-music-key",
                        "bg-foreground/15 border border-border/20 hover:bg-primary/50 active:bg-primary/70",
                        activeKeys.has(blackNote) &&
                          "bg-primary/70 shadow-pad-press",
                      )}
                      onMouseDown={(e) => {
                        e.stopPropagation();
                        playNote(blackNote);
                      }}
                      onMouseUp={(e) => {
                        e.stopPropagation();
                        releaseNote(blackNote);
                      }}
                      onMouseLeave={() => releaseNote(blackNote)}
                      onTouchStart={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        playNote(blackNote);
                      }}
                      onTouchEnd={() => releaseNote(blackNote)}
                      data-ocid={`piano.key.${blackNote.replace("#", "s")}`}
                    />
                  )}
                </div>
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}
