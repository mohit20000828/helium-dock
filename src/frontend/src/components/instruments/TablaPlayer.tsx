import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import type * as Tone from "tone";
import { useAudioEngine } from "../../hooks/useAudioEngine";

const TABLA_PADS = [
  {
    id: "na",
    label: "Na",
    note: "C2",
    desc: "Open Dayan",
    color: "from-primary/20 to-primary/10",
  },
  {
    id: "ti",
    label: "Ti",
    note: "D2",
    desc: "Closed Dayan",
    color: "from-accent/20 to-accent/10",
  },
  {
    id: "te",
    label: "Te",
    note: "E2",
    desc: "Edge Dayan",
    color: "from-chart-3/20 to-chart-3/10",
  },
  {
    id: "ke",
    label: "Ke",
    note: "F2",
    desc: "Bayan slap",
    color: "from-chart-5/20 to-chart-5/10",
  },
  {
    id: "dha",
    label: "Dha",
    note: "G2",
    desc: "Na + Ge",
    color: "from-primary/30 to-accent/20",
  },
  {
    id: "dhin",
    label: "Dhin",
    note: "A2",
    desc: "Full resonant",
    color: "from-accent/30 to-primary/20",
  },
  {
    id: "tin",
    label: "Tin",
    note: "B2",
    desc: "Bright Dayan",
    color: "from-chart-4/20 to-chart-4/10",
  },
  {
    id: "ge",
    label: "Ge",
    note: "C3",
    desc: "Bayan resonant",
    color: "from-chart-2/20 to-chart-2/10",
  },
];

export function TablaPlayer() {
  const { startAudio, createTablaSynth } = useAudioEngine();
  // Use an array of synths for polyphony-like rapid hits
  const synthPoolRef = useRef<Tone.MembraneSynth[]>([]);
  const poolIndexRef = useRef(0);
  const [activePads, setActivePads] = useState<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      for (const s of synthPoolRef.current) s.dispose();
      synthPoolRef.current = [];
    };
  }, []);

  const initAudio = useCallback(async () => {
    await startAudio();
    if (synthPoolRef.current.length === 0) {
      // Pool of 4 synths for rapid polyphonic hits
      synthPoolRef.current = Array.from({ length: 4 }, () =>
        createTablaSynth(),
      );
    }
  }, [startAudio, createTablaSynth]);

  const hitPad = useCallback(
    async (id: string, note: string) => {
      await initAudio();
      setActivePads((prev) => new Set(prev).add(id));

      // Round-robin through synth pool for overlapping hits
      const synth =
        synthPoolRef.current[
          poolIndexRef.current % synthPoolRef.current.length
        ];
      poolIndexRef.current++;
      synth.triggerAttackRelease(note, "8n");

      setTimeout(
        () =>
          setActivePads((prev) => {
            const n = new Set(prev);
            n.delete(id);
            return n;
          }),
        200,
      );
    },
    [initAudio],
  );

  return (
    <div className="space-y-4" data-ocid="tabla.player">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display font-semibold text-foreground">Tabla</h2>
        <span className="text-xs text-accent/80">
          ● Enhanced membrane synthesis
        </span>
      </div>
      <div className="grid grid-cols-4 gap-3 max-w-lg">
        {TABLA_PADS.map((pad, i) => (
          <button
            key={pad.id}
            type="button"
            className={cn(
              `bg-gradient-to-br ${pad.color} border border-border rounded-xl p-4 flex flex-col items-center gap-1`,
              "cursor-pointer transition-smooth active:scale-95 hover:border-primary/40",
              activePads.has(pad.id) &&
                "scale-95 border-accent/60 animate-pad-hit",
            )}
            onMouseDown={() => hitPad(pad.id, pad.note)}
            onTouchStart={(e) => {
              e.preventDefault();
              hitPad(pad.id, pad.note);
            }}
            data-ocid={`tabla.pad.${i + 1}`}
            aria-label={`${pad.label} — ${pad.desc}`}
          >
            <span className="font-display font-bold text-xl text-foreground">
              {pad.label}
            </span>
            <span className="text-xs text-muted-foreground text-center leading-tight">
              {pad.desc}
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Tap pads to play · Polyphonic pool · Touch optimized
      </p>
    </div>
  );
}
