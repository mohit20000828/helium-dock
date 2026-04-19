import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import * as Tone from "tone";
import { useAudioEngine } from "../../hooks/useAudioEngine";

const PADS = [
  {
    id: 1,
    label: "Kick",
    sampleNote: "C1",
    fallbackNote: "C1",
    color: "from-primary/30 to-primary/15",
  },
  {
    id: 2,
    label: "Snare",
    sampleNote: "D1",
    fallbackNote: "D1",
    color: "from-accent/30 to-accent/15",
  },
  {
    id: 3,
    label: "Hi-Hat",
    sampleNote: "F#1",
    fallbackNote: "F#1",
    color: "from-chart-3/30 to-chart-3/15",
  },
  {
    id: 4,
    label: "Open HH",
    sampleNote: "A#1",
    fallbackNote: "A#1",
    color: "from-chart-4/30 to-chart-4/15",
  },
  {
    id: 5,
    label: "Tom 1",
    sampleNote: "E1",
    fallbackNote: "E1",
    color: "from-chart-5/30 to-chart-5/15",
  },
  {
    id: 6,
    label: "Tom 2",
    sampleNote: "A1",
    fallbackNote: "A1",
    color: "from-primary/25 to-chart-5/15",
  },
  {
    id: 7,
    label: "Clap",
    sampleNote: "C#1",
    fallbackNote: "C#1",
    color: "from-accent/25 to-primary/15",
  },
  {
    id: 8,
    label: "Cowbell",
    sampleNote: "G1",
    fallbackNote: "G1",
    color: "from-chart-2/30 to-chart-2/15",
  },
  {
    id: 9,
    label: "Perc 1",
    sampleNote: "D2",
    fallbackNote: "D2",
    color: "from-chart-3/25 to-chart-3/10",
  },
  {
    id: 10,
    label: "Perc 2",
    sampleNote: "E2",
    fallbackNote: "E2",
    color: "from-chart-4/25 to-chart-4/10",
  },
  {
    id: 11,
    label: "FX 1",
    sampleNote: "G2",
    fallbackNote: "G2",
    color: "from-chart-5/25 to-primary/10",
  },
  {
    id: 12,
    label: "FX 2",
    sampleNote: "B2",
    fallbackNote: "B2",
    color: "from-primary/20 to-accent/10",
  },
  {
    id: 13,
    label: "Bass 1",
    sampleNote: "C2",
    fallbackNote: "C2",
    color: "from-chart-2/25 to-chart-2/10",
  },
  {
    id: 14,
    label: "Bass 2",
    sampleNote: "D#2",
    fallbackNote: "D#2",
    color: "from-accent/20 to-chart-3/10",
  },
  {
    id: 15,
    label: "Synth",
    sampleNote: "F2",
    fallbackNote: "F2",
    color: "from-chart-4/25 to-chart-5/10",
  },
  {
    id: 16,
    label: "Crash",
    sampleNote: "A#2",
    fallbackNote: "A#2",
    color: "from-primary/25 to-chart-2/10",
  },
] as const;

/**
 * CDN drum samples from drum-bass-electric folder.
 * Map each pad's note to the closest available CDN sample.
 */
const DRUM_NOTE_MAP: Record<string, string> = {
  C1: "kick",
  D1: "snare",
  "F#1": "hihat-closed",
  "A#1": "hihat-open",
  E1: "tom1",
  A1: "tom2",
  "C#1": "snare",
  G1: "cowbell",
  D2: "perc",
  E2: "perc",
  G2: "fx",
  B2: "fx",
  C2: "kick-long",
  "D#2": "kick",
  F2: "synth-bass",
  "A#2": "crash",
};

/** Actual CDN filenames available in drum-bass-electric */
const CDN_DRUM_FILES: Record<string, string> = {
  kick: "kick.mp3",
  snare: "snare.mp3",
  "hihat-closed": "hihat-closed.mp3",
  "hihat-open": "hihat-open.mp3",
  tom1: "tom1.mp3",
  tom2: "tom2.mp3",
  cowbell: "cowbell.mp3",
  perc: "snare.mp3",
  fx: "hihat-open.mp3",
  "kick-long": "kick.mp3",
  "synth-bass": "kick.mp3",
  crash: "crash.mp3",
};

const CDN_BASE =
  "https://cdn.jsdelivr.net/gh/nbrosowsky/tonejs-instruments@v1.0.1/samples/";

export function DrumPadPlayer() {
  const { startAudio, createMembraneSynth } = useAudioEngine();
  const samplerRef = useRef<Tone.Sampler | null>(null);
  const fallbackRef = useRef<Tone.MembraneSynth | null>(null);
  const [activePads, setActivePads] = useState<Set<number>>(new Set());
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

    // Build URL map: note → full CDN URL
    const urls: Record<string, string> = {};
    for (const [note, sampleKey] of Object.entries(DRUM_NOTE_MAP)) {
      const filename = CDN_DRUM_FILES[sampleKey];
      if (filename) {
        urls[note] = `${CDN_BASE}drum-bass-electric/${filename}`;
      }
    }

    samplerRef.current = new Tone.Sampler({
      urls,
      onload: () => setLoadState("ready"),
      onerror: () => {
        samplerRef.current?.dispose();
        samplerRef.current = null;
        fallbackRef.current = createMembraneSynth();
        setLoadState("fallback");
      },
    }).toDestination();
  }, [startAudio, createMembraneSynth]);

  const hitPad = useCallback(
    async (id: number, note: string) => {
      await initAudio();
      setActivePads((p) => new Set(p).add(id));

      const player = samplerRef.current ?? fallbackRef.current;
      if (player instanceof Tone.Sampler) {
        if (player.loaded) player.triggerAttackRelease(note, "16n");
      } else if (player instanceof Tone.MembraneSynth) {
        player.triggerAttackRelease(note, "16n");
      }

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
    [initAudio],
  );

  return (
    <div className="space-y-4" data-ocid="drum_pad.player">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display font-semibold text-foreground">Drum Pad</h2>
        {loadState === "loading" && (
          <span
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
            data-ocid="drum_pad.loading_state"
          >
            <Loader2 className="w-3 h-3 animate-spin" />
            Loading samples…
          </span>
        )}
        {loadState === "ready" && (
          <span
            className="text-xs text-accent/80"
            data-ocid="drum_pad.success_state"
          >
            ● Real samples
          </span>
        )}
        {loadState === "fallback" && (
          <span
            className="text-xs text-muted-foreground"
            data-ocid="drum_pad.error_state"
          >
            Synth mode
          </span>
        )}
      </div>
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
            onMouseDown={() => hitPad(pad.id, pad.sampleNote)}
            onTouchStart={(e) => {
              e.preventDefault();
              hitPad(pad.id, pad.sampleNote);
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
