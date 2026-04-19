import { Button } from "@/components/ui/button";
import { Play, Square } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAudioEngine } from "../../hooks/useAudioEngine";

const DRONE_NOTES = ["C2", "C3", "G3", "C4"];

export function TanpuraPlayer() {
  const { startAudio, createTanpuraSynth } = useAudioEngine();
  const synthRef = useRef<ReturnType<typeof createTanpuraSynth> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentString, setCurrentString] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(
    () => () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      synthRef.current?.releaseAll();
      synthRef.current?.dispose();
    },
    [],
  );

  const start = useCallback(async () => {
    await startAudio();
    if (!synthRef.current) synthRef.current = createTanpuraSynth();
    setPlaying(true);
    let idx = 0;
    const playString = () => {
      synthRef.current?.triggerAttackRelease(DRONE_NOTES[idx], "2n");
      setCurrentString(idx);
      idx = (idx + 1) % DRONE_NOTES.length;
    };
    playString();
    intervalRef.current = setInterval(playString, 900);
  }, [startAudio, createTanpuraSynth]);

  const stop = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    synthRef.current?.releaseAll();
    setPlaying(false);
    setCurrentString(0);
  }, []);

  return (
    <div className="space-y-6" data-ocid="tanpura.player">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display font-semibold text-foreground">Tanpura</h2>
        <span className="text-xs text-accent/80">● FM drone synthesis</span>
      </div>

      <div className="flex flex-col items-center gap-8 max-w-xs mx-auto py-8">
        {/* Strings visualization */}
        <div className="flex gap-6 h-48 items-end">
          {DRONE_NOTES.map((note, i) => (
            <div
              key={note}
              className="flex flex-col items-center gap-2"
              data-ocid={`tanpura.string.${i + 1}`}
            >
              <div
                className={`w-0.5 rounded-full transition-smooth ${
                  playing && currentString === i
                    ? "bg-accent h-48 animate-pulse"
                    : "bg-border h-40"
                }`}
              />
              <span className="text-xs font-mono text-muted-foreground">
                {note}
              </span>
            </div>
          ))}
        </div>

        <Button
          size="lg"
          onClick={playing ? stop : start}
          className={
            playing
              ? "bg-destructive/20 text-destructive border border-destructive/30 hover:bg-destructive/30"
              : "gradient-primary-bg text-primary-foreground shadow-elevated hover:opacity-90"
          }
          data-ocid="tanpura.play_button"
        >
          {playing ? (
            <>
              <Square className="w-4 h-4 mr-2 fill-current" />
              Stop Tanpura
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2 fill-current" />
              Start Drone
            </>
          )}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Continuous drone · Sa–Pa–Sa tuning · Classical Indian accompaniment · FM
        synthesis for natural harmonics
      </p>
    </div>
  );
}
