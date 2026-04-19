import { cn } from "@/lib/utils";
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

export function PianoPlayer() {
  const { startAudio, createReverb } = useAudioEngine();
  const synthRef = useRef<Tone.PolySynth | null>(null);
  const reverbRef = useRef<Tone.Reverb | null>(null);
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());

  useEffect(
    () => () => {
      synthRef.current?.dispose();
      reverbRef.current?.dispose();
    },
    [],
  );

  const initAudio = useCallback(async () => {
    await startAudio();
    if (!synthRef.current) {
      synthRef.current = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: "sine" },
        envelope: { attack: 0.005, decay: 0.3, sustain: 0.7, release: 1.2 },
      }).toDestination();
    }
  }, [startAudio]);

  const handleReverbChange = useCallback(
    (enabled: boolean, intensity: number) => {
      reverbRef.current?.dispose();
      if (enabled && synthRef.current) {
        reverbRef.current = createReverb(intensity);
        synthRef.current.connect(reverbRef.current);
      }
    },
    [createReverb],
  );

  const playNote = useCallback(
    async (note: string) => {
      await initAudio();
      setActiveKeys((p) => new Set(p).add(note));
      synthRef.current?.triggerAttack(note);
    },
    [initAudio],
  );

  const releaseNote = useCallback((note: string) => {
    setActiveKeys((p) => {
      const n = new Set(p);
      n.delete(note);
      return n;
    });
    synthRef.current?.triggerRelease(note);
  }, []);

  return (
    <div className="space-y-4" data-ocid="piano.player">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display font-semibold text-foreground">Piano</h2>
        <ReverbControl onReverbChange={handleReverbChange} />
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
