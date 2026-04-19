import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Pause, Play, Square } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NoteSequence } from "../types";

interface DemoPlayerProps {
  sequence: NoteSequence;
  onNotePlay?: (note: string) => void;
  className?: string;
  label?: string;
}

export function DemoPlayer({
  sequence,
  onNotePlay,
  className,
  label = "Play Demo",
}: DemoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const stop = useCallback(() => {
    clearTimeouts();
    setIsPlaying(false);
    setActiveNote(null);
  }, [clearTimeouts]);

  useEffect(() => () => clearTimeouts(), [clearTimeouts]);

  const play = useCallback(() => {
    if (isPlaying) return;
    setIsPlaying(true);
    setActiveNote(null);

    for (const { note, time, duration } of sequence) {
      const t1 = setTimeout(() => {
        setActiveNote(note);
        onNotePlay?.(note);
      }, time * 1000);

      const t2 = setTimeout(
        () => {
          setActiveNote((prev) => (prev === note ? null : prev));
        },
        (time + duration) * 1000,
      );

      timeoutsRef.current.push(t1, t2);
    }

    const totalDuration = sequence.reduce(
      (max, s) => Math.max(max, s.time + s.duration),
      0,
    );
    const tEnd = setTimeout(
      () => {
        setIsPlaying(false);
        setActiveNote(null);
      },
      totalDuration * 1000 + 200,
    );
    timeoutsRef.current.push(tEnd);
  }, [isPlaying, sequence, onNotePlay]);

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      data-ocid="demo.player"
    >
      <Button
        variant="outline"
        size="sm"
        onClick={isPlaying ? stop : play}
        className={cn(
          "gap-2 text-xs transition-smooth",
          isPlaying &&
            "bg-accent/15 text-accent border-accent/30 hover:bg-accent/25",
        )}
        data-ocid="demo.play_button"
      >
        {isPlaying ? (
          <>
            <Square className="w-3.5 h-3.5 fill-current" />
            Stop
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 fill-current" />
            {label}
          </>
        )}
      </Button>
      {activeNote && (
        <span className="text-xs font-mono text-accent animate-pulse-accent px-2 py-1 bg-accent/10 rounded border border-accent/20">
          ♪ {activeNote}
        </span>
      )}
    </div>
  );
}
