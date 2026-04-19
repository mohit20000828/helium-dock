import { Button } from "@/components/ui/button";
import { RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { useLandscape } from "../hooks/useLandscape";

export function LandscapePrompt() {
  const { shouldShowPrompt } = useLandscape();
  const [dismissed, setDismissed] = useState(false);

  if (!shouldShowPrompt || dismissed) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-md"
      data-ocid="landscape.prompt"
    >
      <div className="text-center px-8 py-10 max-w-sm mx-auto space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl gradient-primary-bg flex items-center justify-center shadow-elevated animate-float">
          <RotateCcw className="w-7 h-7 text-primary-foreground" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-bold text-foreground">
            Rotate to Landscape
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            For the best music playing experience, rotate your device to
            landscape mode.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setDismissed(true)}
          className="gap-2"
          data-ocid="landscape.dismiss.button"
        >
          <X className="w-4 h-4" />
          Continue anyway
        </Button>
      </div>
    </div>
  );
}
