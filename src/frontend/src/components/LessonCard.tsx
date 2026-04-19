import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import type { Lesson } from "../types";

interface LessonCardProps {
  lesson: Lesson;
  index?: number;
  completed?: boolean;
}

const LEVEL_STYLES: Record<Lesson["level"], string> = {
  Beginner: "bg-chart-4/15 text-chart-4 border-chart-4/25",
  Intermediate: "bg-accent/15 text-accent border-accent/25",
  Advanced: "bg-primary/15 text-primary border-primary/25",
};

export function LessonCard({
  lesson,
  index = 0,
  completed = false,
}: LessonCardProps) {
  return (
    <Card
      className={`group card-elevated hover:shadow-elevated transition-smooth hover:-translate-y-1 overflow-hidden ${completed ? "opacity-80" : ""}`}
      data-ocid={`lesson.card.${index + 1}`}
    >
      <CardContent className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <Badge
            variant="outline"
            className={`text-xs shrink-0 ${LEVEL_STYLES[lesson.level]}`}
          >
            {lesson.level}
          </Badge>
          {completed && (
            <span className="text-xs text-chart-4 font-medium bg-chart-4/10 px-2 py-0.5 rounded-full border border-chart-4/20">
              ✓ Done
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors-fast">
            {lesson.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {lesson.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          {lesson.duration && (
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {lesson.duration}
            </span>
          )}
          <Link
            to="/lessons/$slug"
            params={{ slug: lesson.slug }}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors-fast group/link ml-auto"
            data-ocid={`lesson.start_button.${index + 1}`}
          >
            Start Lesson
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
