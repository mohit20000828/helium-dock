import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import * as Tone from "tone";
import { useAudioEngine } from "../../hooks/useAudioEngine";
import { ReverbControl } from "../ReverbControl";

type OscType = "sine" | "square" | "sawtooth" | "triangle";

const NOTES = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5"];
const OSC_TYPES: OscType[] = ["sine", "square", "sawtooth", "triangle"];

export function SynthPlayer() {
  const { startAudio, createReverb } = useAudioEngine();
  const synthRef = useRef<Tone.PolySynth | null>(null);
  const reverbRef = useRef<Tone.Reverb | null>(null);
  const [oscType, setOscType] = useState<OscType>("sawtooth");
  const [filterFreq, setFilterFreq] = useState(2000);
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());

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
        oscillator: { type: oscType },
        envelope: { attack: 0.05, decay: 0.2, sustain: 0.6, release: 0.8 },
      }).toDestination();
    }
  }, [startAudio, oscType]);

  const handleOscChange = useCallback((type: OscType) => {
    setOscType(type);
    if (synthRef.current) {
      synthRef.current.set({ oscillator: { type } });
    }
  }, []);

  const handleFilterChange = useCallback((vals: number[]) => {
    setFilterFreq(vals[0]);
  }, []);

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
      setActiveNotes((p) => new Set(p).add(note));
      synthRef.current?.triggerAttack(note);
    },
    [initAudio],
  );

  const releaseNote = useCallback((note: string) => {
    setActiveNotes((p) => {
      const n = new Set(p);
      n.delete(note);
      return n;
    });
    synthRef.current?.triggerRelease(note);
  }, []);

  return (
    <div className="space-y-6" data-ocid="synth.player">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display font-semibold text-foreground">
          Synthesizer
        </h2>
        <ReverbControl onReverbChange={handleReverbChange} />
      </div>

      {/* Oscillator select */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground uppercase tracking-wide">
          Waveform
        </Label>
        <div className="flex gap-2 flex-wrap">
          {OSC_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => handleOscChange(type)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-mono border transition-smooth cursor-pointer",
                oscType === type
                  ? "bg-primary/20 border-primary/40 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground",
              )}
              data-ocid={`synth.osc.${type}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="space-y-2 max-w-xs">
        <Label className="text-xs text-muted-foreground uppercase tracking-wide">
          Filter Cutoff: {filterFreq}Hz
        </Label>
        <Slider
          value={[filterFreq]}
          min={100}
          max={8000}
          step={100}
          onValueChange={handleFilterChange}
          data-ocid="synth.filter.slider"
        />
      </div>

      {/* Notes */}
      <div className="flex flex-wrap gap-2">
        {NOTES.map((note, i) => (
          <button
            key={note}
            type="button"
            className={cn(
              "w-12 h-20 border border-border rounded-b-lg cursor-pointer transition-smooth select-none",
              "bg-foreground/90 hover:bg-primary/30 active:bg-primary/50 flex items-end justify-center pb-2",
              activeNotes.has(note) && "bg-primary/50 shadow-pad-press",
            )}
            onMouseDown={() => playNote(note)}
            onMouseUp={() => releaseNote(note)}
            onMouseLeave={() => releaseNote(note)}
            onTouchStart={(e) => {
              e.preventDefault();
              playNote(note);
            }}
            onTouchEnd={() => releaseNote(note)}
            data-ocid={`synth.key.${i + 1}`}
            aria-label={`Play ${note}`}
          >
            <span className="text-[9px] font-mono text-background/50">
              {note}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
