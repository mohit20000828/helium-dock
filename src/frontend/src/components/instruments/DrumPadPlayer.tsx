import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAudioEngine } from "../../hooks/useAudioEngine";

const PADS = [
  { id: 1, label: "Kick", note: "C1", color: "from-primary/30 to-primary/15" },
  { id: 2, label: "Snare", note: "D1", color: "from-accent/30 to-accent/15" },
  {
    id: 3,
    label: "Hi-Hat",
    note: "F#1",
    color: "from-chart-3/30 to-chart-3/15",
  },
  {
    id: 4,
    label: "Open HH",
    note: "A#1",
    color: "from-chart-4/30 to-chart-4/15",
  },
  { id: 5, label: "Tom 1", note: "E1", color: "from-chart-5/30 to-chart-5/15" },
  { id: 6, label: "Tom 2", note: "A1", color: "from-primary/25 to-chart-5/15" },
  { id: 7, label: "Clap", note: "C#1", color: "from-accent/25 to-primary/15" },
  {
    id: 8,
    label: "Cowbell",
    note: "G1",
    color: "from-chart-2/30 to-chart-2/15",
  },
  {
    id: 9,
    label: "Perc 1",
    note: "D2",
    color: "from-chart-3/25 to-chart-3/10",
  },
  {
    id: 10,
    label: "Perc 2",
    note: "E2",
    color: "from-chart-4/25 to-chart-4/10",
  },
  { id: 11, label: "FX 1", note: "G2", color: "from-chart-5/25 to-primary/10" },
  { id: 12, label: "FX 2", note: "B2", color: "from-primary/20 to-accent/10" },
  {
    id: 13,
    label: "Bass 1",
    note: "C2",
    color: "from-chart-2/25 to-chart-2/10",
  },
  {
    id: 14,
    label: "Bass 2",
    note: "D#2",
    color: "from-accent/20 to-chart-3/10",
  },
  {
    id: 15,
    label: "Synth",
    note: "F2",
    color: "from-chart-4/25 to-chart-5/10",
  },
  {
    id: 16,
    label: "Crash",
    note: "A#2",
    color: "from-primary/25 to-chart-2/10",
  },
];

export function DrumPadPlayer() {
  const { startAudio, createMembraneSynth } = useAudioEngine();
  const synthRef = useRef<ReturnType<typeof createMembraneSynth> | null>(null);
  const [activePads, setActivePads] = useState<Set<number>>(new Set());

  useEffect(
    () => () => {
      synthRef.current?.dispose();
    },
    [],
  );

  const hitPad = useCallback(
    async (id: number, note: string) => {
      await startAudio();
      if (!synthRef.current) synthRef.current = createMembraneSynth();
      setActivePads((p) => new Set(p).add(id));
      synthRef.current.triggerAttackRelease(note, "16n");
      setTimeout(
        () =>
          setActivePads((p) => {
            const n = new Set(p);
            n.delete(id);
            return n;
          }),
        150,
      );
    },
    [startAudio, createMembraneSynth],
  );

  return (
    <div className="space-y-4" data-ocid="drum_pad.player">
      <h2 className="font-display font-semibold text-foreground">Drum Pad</h2>
      <div className="grid grid-cols-4 gap-2 max-w-sm">
        {PADS.map((pad) => (
          <button
            key={pad.id}
            type="button"
            className={cn(
              `bg-gradient-to-br ${pad.color} border border-border rounded-lg p-3`,
              "flex flex-col items-center justify-center gap-0.5 cursor-pointer",
              "transition-smooth hover:border-primary/40 active:scale-95 min-h-[64px]",
              activePads.has(pad.id) &&
                "scale-95 border-accent/60 shadow-pad-press",
            )}
            onMouseDown={() => hitPad(pad.id, pad.note)}
            onTouchStart={(e) => {
              e.preventDefault();
              hitPad(pad.id, pad.note);
            }}
            data-ocid={`drum_pad.pad.${pad.id}`}
            aria-label={pad.label}
          >
            <span className="text-xs font-semibold text-foreground text-center leading-tight">
              {pad.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
