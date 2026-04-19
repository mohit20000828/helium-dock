import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import * as Tone from "tone";
import { useAudioEngine } from "../../hooks/useAudioEngine";

const CHORDS: Record<string, string[]> = {
  "C Maj": ["C3", "E3", "G3"],
  "G Maj": ["G3", "B3", "D4"],
  "A Min": ["A3", "C4", "E4"],
  "F Maj": ["F3", "A3", "C4"],
  "D Min": ["D3", "F3", "A3"],
  "E Min": ["E3", "G3", "B3"],
  Bm: ["B3", "D4", "F#4"],
  C7: ["C3", "E3", "G3", "Bb3"],
};

const SINGLE_NOTES = ["E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5"];

/** CDN note map for acoustic guitar */
const GUITAR_NOTE_MAP: Record<string, string> = {
  A2: "A2",
  "A#2": "As2",
  B2: "B2",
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
};

export function GuitarPlayer() {
  const { startAudio, createCDNSampler, createPluckSynth } = useAudioEngine();
  const samplerRef = useRef<Tone.Sampler | null>(null);
  const fallbackRef = useRef<Tone.PluckSynth | null>(null);
  const [mode, setMode] = useState<"chords" | "notes">("chords");
  const [activeChord, setActiveChord] = useState<string | null>(null);
  const [loadState, setLoadState] = useState<
    "idle" | "loading" | "ready" | "fallback"
  >("idle");

  useEffect(() => {
    return () => {
      samplerRef.current?.dispose();
      fallbackRef.current?.dispose();
    };
  }, []);

  const initAudio = useCallback(async () => {
    await startAudio();
    if (samplerRef.current || fallbackRef.current) return;

    setLoadState("loading");
    samplerRef.current = createCDNSampler(
      "guitar-acoustic",
      GUITAR_NOTE_MAP,
      () => setLoadState("ready"),
      () => {
        samplerRef.current?.dispose();
        samplerRef.current = null;
        fallbackRef.current = createPluckSynth();
        setLoadState("fallback");
      },
    );
  }, [startAudio, createCDNSampler, createPluckSynth]);

  const playNote = useCallback(
    async (note: string) => {
      await initAudio();
      const player = samplerRef.current ?? fallbackRef.current;
      if (player instanceof Tone.Sampler) {
        if (player.loaded) player.triggerAttack(note);
      } else if (player instanceof Tone.PluckSynth) {
        player.triggerAttack(note);
      }
    },
    [initAudio],
  );

  const strumChord = useCallback(
    async (name: string, notes: string[]) => {
      await initAudio();
      setActiveChord(name);
      notes.forEach((note, i) => {
        setTimeout(() => playNote(note), i * 50);
      });
      setTimeout(() => setActiveChord(null), 600);
    },
    [initAudio, playNote],
  );

  return (
    <div className="space-y-5" data-ocid="guitar.player">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display font-semibold text-foreground">Guitar</h2>
        <div className="flex rounded-lg border border-border overflow-hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMode("chords")}
            className={cn(
              "rounded-none text-xs px-3",
              mode === "chords" && "bg-primary/15 text-primary",
            )}
            data-ocid="guitar.chords.tab"
          >
            Chords
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMode("notes")}
            className={cn(
              "rounded-none text-xs px-3 border-l border-border",
              mode === "notes" && "bg-primary/15 text-primary",
            )}
            data-ocid="guitar.notes.tab"
          >
            Single Notes
          </Button>
        </div>
        {loadState === "loading" && (
          <span
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
            data-ocid="guitar.loading_state"
          >
            <Loader2 className="w-3 h-3 animate-spin" />
            Loading samples…
          </span>
        )}
        {loadState === "ready" && (
          <span
            className="text-xs text-accent/80"
            data-ocid="guitar.success_state"
          >
            ● Real samples
          </span>
        )}
        {loadState === "fallback" && (
          <span
            className="text-xs text-muted-foreground"
            data-ocid="guitar.error_state"
          >
            Synth mode
          </span>
        )}
      </div>

      {mode === "chords" ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg">
          {Object.entries(CHORDS).map(([name, notes], i) => (
            <button
              key={name}
              type="button"
              className={cn(
                "border border-border rounded-xl p-4 text-center cursor-pointer transition-smooth",
                "bg-gradient-to-br from-muted/60 to-muted/20 hover:border-primary/40 active:scale-95",
                activeChord === name && "border-accent/60 bg-accent/10",
              )}
              onClick={() => strumChord(name, notes)}
              data-ocid={`guitar.chord.${i + 1}`}
              aria-label={`Play ${name} chord`}
            >
              <span className="font-display font-bold text-lg text-foreground">
                {name}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 max-w-lg">
          {SINGLE_NOTES.map((note, i) => (
            <button
              key={note}
              type="button"
              className="w-12 h-12 border border-border rounded-lg bg-muted/40 hover:bg-primary/20 active:scale-95 transition-smooth font-mono text-xs text-foreground font-medium cursor-pointer"
              onMouseDown={() => playNote(note)}
              onTouchStart={(e) => {
                e.preventDefault();
                playNote(note);
              }}
              data-ocid={`guitar.note.${i + 1}`}
            >
              {note}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
