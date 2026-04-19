import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import type * as Tone from "tone";
import { useAudioEngine } from "../../hooks/useAudioEngine";
import { DemoPlayer } from "../DemoPlayer";
import { ReverbControl } from "../ReverbControl";

const WHITE_KEYS = ["C", "D", "E", "F", "G", "A", "B"] as const;
const BLACK_KEYS: Record<string, string | null> = {
  C: "C#",
  D: "D#",
  E: null,
  F: "F#",
  G: "G#",
  A: "A#",
  B: null,
};
const OCTAVES = [3, 4, 5];

const DEMO_SEQUENCE = [
  { note: "C4", time: 0, duration: 0.4 },
  { note: "D4", time: 0.45, duration: 0.4 },
  { note: "E4", time: 0.9, duration: 0.4 },
  { note: "F4", time: 1.35, duration: 0.4 },
  { note: "G4", time: 1.8, duration: 0.4 },
  { note: "A4", time: 2.25, duration: 0.4 },
  { note: "B4", time: 2.7, duration: 0.4 },
  { note: "C5", time: 3.15, duration: 0.8 },
];

export function HarmoniumPlayer() {
  const { startAudio, createHarmoniumSynth, createReverb } = useAudioEngine();
  const synthRef = useRef<Tone.PolySynth<Tone.FMSynth> | null>(null);
  const reverbRef = useRef<Tone.Reverb | null>(null);
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());
  const [reverbEnabled, setReverbEnabled] = useState(false);

  useEffect(() => {
    return () => {
      synthRef.current?.dispose();
      reverbRef.current?.dispose();
    };
  }, []);

  const initAudio = useCallback(async () => {
    await startAudio();
    if (!synthRef.current) {
      synthRef.current = createHarmoniumSynth();
    }
  }, [startAudio, createHarmoniumSynth]);

  const handleReverbChange = useCallback(
    (enabled: boolean, intensity: number) => {
      setReverbEnabled(enabled);
      if (synthRef.current) {
        reverbRef.current?.dispose();
        if (enabled) {
          reverbRef.current = createReverb(intensity);
          synthRef.current.connect(reverbRef.current);
        } else {
          synthRef.current.toDestination();
        }
      }
    },
    [createReverb],
  );

  const playNote = useCallback(
    async (note: string) => {
      await initAudio();
      setActiveKeys((prev) => new Set(prev).add(note));
      synthRef.current?.triggerAttack(note);
    },
    [initAudio],
  );

  const releaseNote = useCallback((note: string) => {
    setActiveKeys((prev) => {
      const next = new Set(prev);
      next.delete(note);
      return next;
    });
    synthRef.current?.triggerRelease(note);
  }, []);

  const handleDemoNote = useCallback(
    (note: string) => {
      playNote(note);
      setTimeout(() => releaseNote(note), 350);
    },
    [playNote, releaseNote],
  );

  return (
    <div className="space-y-4" data-ocid="harmonium.player">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <h2 className="font-display font-semibold text-foreground">
          Harmonium
        </h2>
        <ReverbControl onReverbChange={handleReverbChange} />
        <DemoPlayer
          sequence={DEMO_SEQUENCE}
          onNotePlay={handleDemoNote}
          label="Play Sa Re Ga"
        />
        <span className="text-xs text-accent/80">● FM Synthesis</span>
      </div>

      {/* Keyboard */}
      <div className="overflow-x-auto pb-4">
        <div className="flex min-w-max select-none">
          {OCTAVES.flatMap((oct) =>
            WHITE_KEYS.map((key) => {
              const note = `${key}${oct}`;
              const blackNote = BLACK_KEYS[key]
                ? `${BLACK_KEYS[key]}${oct}`
                : null;
              return (
                <div key={note} className="relative">
                  {/* White key */}
                  <div
                    className={cn(
                      "w-10 h-36 border border-border/40 rounded-b-md cursor-pointer transition-smooth",
                      "bg-foreground/90 hover:bg-accent/20 active:bg-accent/40",
                      activeKeys.has(note) && "bg-accent/40 shadow-pad-press",
                    )}
                    onMouseDown={() => playNote(note)}
                    onMouseUp={() => releaseNote(note)}
                    onMouseLeave={() => releaseNote(note)}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      playNote(note);
                    }}
                    onTouchEnd={() => releaseNote(note)}
                    data-ocid={`harmonium.key.${note}`}
                  >
                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] text-background/60 font-mono">
                      {key}
                      {oct}
                    </span>
                  </div>
                  {/* Black key */}
                  {blackNote && (
                    <div
                      className={cn(
                        "absolute top-0 -right-3 z-10 w-6 h-20 rounded-b-sm cursor-pointer transition-smooth",
                        "bg-foreground/15 border border-border/40 hover:bg-primary/40 active:bg-primary/60",
                        activeKeys.has(blackNote) &&
                          "bg-primary/60 shadow-pad-press",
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
                      data-ocid={`harmonium.key.${blackNote.replace("#", "s")}`}
                    />
                  )}
                </div>
              );
            }),
          )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        {reverbEnabled ? "🔊 Reverb ON" : "Touch or click any key to play"} ·
        FMSynth Polyphonic · {OCTAVES.length} octaves
      </p>
    </div>
  );
}
