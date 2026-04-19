import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Instrument } from "../types";

interface InstrumentCardProps {
  instrument: Instrument;
  index?: number;
}

const CATEGORY_COLORS: Record<Instrument["category"], string> = {
  classical: "bg-primary/15 text-primary border-primary/25",
  percussion: "bg-accent/15 text-accent border-accent/25",
  string: "bg-chart-3/15 text-chart-3 border-chart-3/25",
  wind: "bg-chart-4/15 text-chart-4 border-chart-4/25",
  electronic: "bg-chart-5/15 text-chart-5 border-chart-5/25",
  voice: "bg-chart-2/15 text-chart-2 border-chart-2/25",
};

export function InstrumentCard({ instrument, index = 0 }: InstrumentCardProps) {
  return (
    <Card
      className="group card-elevated hover:shadow-elevated transition-smooth hover:-translate-y-1 overflow-hidden"
      data-ocid={`instrument.card.${index + 1}`}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div
            className="text-4xl leading-none"
            role="img"
            aria-label={instrument.name}
          >
            {instrument.emoji}
          </div>
          <Badge
            variant="outline"
            className={`text-xs capitalize shrink-0 ${CATEGORY_COLORS[instrument.category]}`}
          >
            {instrument.category}
          </Badge>
        </div>

        <div className="mt-4 space-y-2">
          <h3 className="font-display font-semibold text-foreground text-lg leading-tight">
            {instrument.name}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {instrument.description}
          </p>
        </div>

        <Link
          to="/instruments/$id"
          params={{ id: instrument.id }}
          className="mt-5 flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors-fast group/link"
          data-ocid={`instrument.play_button.${index + 1}`}
        >
          Play Now
          <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </CardContent>
    </Card>
  );
}
