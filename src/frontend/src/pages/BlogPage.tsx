import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { BlogCard } from "../components/BlogCard";
import { Layout } from "../components/Layout";
import { type FullBlogPost, STATIC_BLOG_POSTS } from "../data/blogPosts";
import { useGetAllBlogPosts } from "../hooks/useQueries";
import type { BlogPost } from "../types";

const CATEGORIES = [
  "All",
  "Instruments",
  "Theory",
  "Practice",
  "Ragas",
  "Beginners",
] as const;
type Category = (typeof CATEGORIES)[number];

function formatDate(ts: bigint | string | number): string {
  const ms = typeof ts === "bigint" ? Number(ts) / 1_000_000 : Number(ts);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(ms));
}

function getCategory(post: BlogPost): string {
  return (post as FullBlogPost).category ?? "General";
}

function getReadTime(post: BlogPost): number {
  return (post as FullBlogPost).readTime ?? 5;
}

function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      data-ocid="blog.featured.card"
    >
      <Card className="overflow-hidden card-elevated hover:shadow-elevated transition-smooth group">
        <CardContent className="p-0">
          <div className="grid md:grid-cols-5 gap-0">
            <div className="md:col-span-2 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 flex items-center justify-center min-h-48 md:min-h-full relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_50%,oklch(var(--primary))_0%,transparent_60%)]" />
              <div className="relative z-10 text-center p-8 space-y-3">
                <div className="text-6xl">🎵</div>
                <Badge variant="secondary" className="text-xs font-medium">
                  Featured Post
                </Badge>
              </div>
            </div>
            <div className="md:col-span-3 p-8 flex flex-col gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="text-xs">{getCategory(post)}</Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {getReadTime(post)} min read
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground leading-tight group-hover:text-primary transition-colors duration-200">
                {post.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-border/50">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(post.publishedAt)}
                  </span>
                </div>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  data-ocid="blog.featured.read_more"
                >
                  <Button size="sm" className="gap-2 group/btn">
                    Read Article
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function BlogPage() {
  const { data: remotePosts = [] } = useGetAllBlogPosts();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const allPosts: BlogPost[] =
    remotePosts.length > 0 ? remotePosts : STATIC_BLOG_POSTS;
  const [featured, ...restPosts] = allPosts;

  const filtered = restPosts.filter((p) => {
    const matchesSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || getCategory(p) === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      {/* Hero Header */}
      <section className="bg-card border-b border-border/50">
        <div className="container mx-auto px-4 py-16 text-center space-y-5">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium"
          >
            <BookOpen className="w-4 h-4" />
            Music Learning Blog
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl text-foreground"
          >
            Music Learning <span className="text-gradient-primary">Blog</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg"
          >
            Deepen your understanding of Indian classical music, world
            instruments, ragas, and music theory. Expert articles to guide every
            stage of your musical journey.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="max-w-lg mx-auto relative"
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search articles about ragas, instruments, practice…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 bg-background"
              data-ocid="blog.search_input"
            />
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 space-y-12">
        {/* Category Filters */}
        <div
          className="flex items-center gap-2 flex-wrap"
          data-ocid="blog.category.filter"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              data-ocid={`blog.category.${cat.toLowerCase()}.tab`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-smooth border ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {featured && activeCategory === "All" && search === "" && (
          <section>
            <h2 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-primary inline-block" />
              Latest Article
            </h2>
            <FeaturedPost post={featured} />
          </section>
        )}

        {/* Blog Grid */}
        <section>
          {(activeCategory !== "All" || search !== "") && (
            <h2 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-primary inline-block" />
              {activeCategory !== "All" ? activeCategory : "Search Results"}
              <span className="text-muted-foreground font-normal text-sm">
                ({filtered.length} article{filtered.length !== 1 ? "s" : ""})
              </span>
            </h2>
          )}
          {activeCategory === "All" && search === "" && (
            <h2 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-accent inline-block" />
              All Articles
            </h2>
          )}

          {filtered.length === 0 ? (
            <div
              className="text-center py-20 space-y-4"
              data-ocid="blog.empty_state"
            >
              <p className="text-5xl">🔍</p>
              <p className="text-foreground font-display font-semibold text-xl">
                No articles found
              </p>
              <p className="text-muted-foreground">
                Try a different search term or category
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                data-ocid="blog.clear_filters.button"
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="blog.posts.list"
            >
              {(activeCategory === "All" && search === ""
                ? filtered
                : filtered
              ).map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                  data-ocid={`blog.posts.item.${i + 1}`}
                >
                  <div className="h-full flex flex-col">
                    <div className="mb-2">
                      <Badge variant="outline" className="text-xs">
                        {getCategory(post)}
                      </Badge>
                    </div>
                    <BlogCard post={post} index={i} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Newsletter CTA */}
        <section className="bg-muted/40 rounded-2xl p-8 text-center space-y-4 border border-border/50">
          <h3 className="font-display font-bold text-2xl text-foreground">
            Never Miss an Article
          </h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Get our latest music learning guides, raga explorations, and
            instrument tutorials delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              placeholder="your@email.com"
              className="flex-1"
              data-ocid="blog.newsletter.input"
            />
            <Button data-ocid="blog.newsletter.submit_button">
              Subscribe Free
            </Button>
          </div>
        </section>
      </div>
    </Layout>
  );
}
