import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { SlidersHorizontal, Volume2, VolumeX } from "lucide-react";
import { useCallback, useRef, useState } from "react";

interface ReverbControlProps {
  onReverbChange?: (enabled: boolean, intensity: number) => void;
  className?: string;
}

export function ReverbControl({
  onReverbChange,
  className,
}: ReverbControlProps) {
  const [enabled, setEnabled] = useState(false);
  const [intensity, setIntensity] = useState(0.3);
  const [showSlider, setShowSlider] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleToggle = useCallback(() => {
    const next = !enabled;
    setEnabled(next);
    onReverbChange?.(next, intensity);
  }, [enabled, intensity, onReverbChange]);

  const handleIntensityChange = useCallback(
    (values: number[]) => {
      const val = values[0];
      setIntensity(val);
      onReverbChange?.(enabled, val);
    },
    [enabled, onReverbChange],
  );

  const handleSliderHover = (show: boolean) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (!show) {
      timeoutRef.current = setTimeout(() => setShowSlider(false), 800);
    } else {
      setShowSlider(true);
    }
  };

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      data-ocid="reverb.control"
    >
      <Button
        variant="outline"
        size="sm"
        onClick={handleToggle}
        className={cn(
          "gap-1.5 text-xs transition-smooth",
          enabled
            ? "bg-primary/15 text-primary border-primary/30 hover:bg-primary/25"
            : "text-muted-foreground",
        )}
        data-ocid="reverb.toggle"
      >
        {enabled ? (
          <Volume2 className="w-3.5 h-3.5" />
        ) : (
          <VolumeX className="w-3.5 h-3.5" />
        )}
        Reverb
      </Button>

      <div
        className="relative"
        onMouseEnter={() => handleSliderHover(true)}
        onMouseLeave={() => handleSliderHover(false)}
        onTouchStart={() => setShowSlider((s) => !s)}
      >
        <Button
          variant="ghost"
          size="icon"
          className="w-7 h-7 text-muted-foreground hover:text-foreground"
          aria-label="Adjust reverb intensity"
          data-ocid="reverb.settings.button"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </Button>

        {showSlider && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-popover border border-border rounded-lg p-3 shadow-elevated w-32 z-10 animate-slide-up">
            <p className="text-xs text-muted-foreground text-center mb-2">
              {Math.round(intensity * 100)}%
            </p>
            <Slider
              value={[intensity]}
              min={0}
              max={1}
              step={0.05}
              onValueChange={handleIntensityChange}
              disabled={!enabled}
              data-ocid="reverb.intensity.slider"
            />
          </div>
        )}
      </div>
    </div>
  );
}
