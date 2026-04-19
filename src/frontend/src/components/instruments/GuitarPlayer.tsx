import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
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

export function GuitarPlayer() {
  const { startAudio, createPluckSynth } = useAudioEngine();
  const synthRef = useRef<ReturnType<typeof createPluckSynth> | null>(null);
  const [mode, setMode] = useState<"chords" | "notes">("chords");
  const [activeChord, setActiveChord] = useState<string | null>(null);

  useEffect(
    () => () => {
      synthRef.current?.dispose();
    },
    [],
  );

  const initAudio = useCallback(async () => {
    await startAudio();
    if (!synthRef.current) synthRef.current = createPluckSynth();
  }, [startAudio, createPluckSynth]);

  const strumChord = useCallback(
    async (name: string, notes: string[]) => {
      await initAudio();
      setActiveChord(name);
      notes.forEach((note, i) => {
        setTimeout(() => synthRef.current?.triggerAttack(note), i * 40);
      });
      setTimeout(() => setActiveChord(null), 500);
    },
    [initAudio],
  );

  const pluckNote = useCallback(
    async (note: string) => {
      await initAudio();
      synthRef.current?.triggerAttack(note);
    },
    [initAudio],
  );

  return (
    <div className="space-y-5" data-ocid="guitar.player">
      <div className="flex items-center gap-3">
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
              onMouseDown={() => pluckNote(note)}
              onTouchStart={(e) => {
                e.preventDefault();
                pluckNote(note);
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
