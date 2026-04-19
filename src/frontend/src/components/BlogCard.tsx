import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, User } from "lucide-react";
import type { BlogPost } from "../types";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

function formatDate(ts: bigint | string): string {
  const ms = typeof ts === "bigint" ? Number(ts) / 1_000_000 : Number(ts);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(ms));
}

export function BlogCard({ post, index = 0 }: BlogCardProps) {
  return (
    <Card
      className="group card-elevated hover:shadow-elevated transition-smooth hover:-translate-y-1 overflow-hidden"
      data-ocid={`blog.card.${index + 1}`}
    >
      <CardContent className="p-6 flex flex-col gap-4">
        <div className="space-y-2">
          <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors-fast">
            {post.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto pt-2 border-t border-border/50">
          <span className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            <span className="truncate max-w-28">{post.author}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(post.publishedAt)}</span>
          </span>
        </div>

        <Link
          to="/blog/$slug"
          params={{ slug: post.slug }}
          className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors-fast group/link"
          data-ocid={`blog.read_more.${index + 1}`}
        >
          Read More
          <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </CardContent>
    </Card>
  );
}
