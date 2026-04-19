import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { BlogCard } from "../components/BlogCard";
import { Layout } from "../components/Layout";
import { type FullBlogPost, STATIC_BLOG_POSTS } from "../data/blogPosts";
import { useGetBlogPostBySlug } from "../hooks/useQueries";
import { getSEOMeta } from "../lib/seo";
import type { BlogPost } from "../types";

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

function getFullContent(post: BlogPost): string {
  const fp = post as FullBlogPost;
  if (fp.fullContent && fp.fullContent.length > 50) return fp.fullContent;
  if (post.content && post.content.length > 50) return post.content;
  return "Content coming soon.";
}

function ArticleContent({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/);
  return (
    <div className="space-y-5 text-foreground/90 leading-relaxed">
      {blocks.map((block, i) => {
        const key = `block-${i}`;
        if (block.startsWith("## ")) {
          return (
            <h2
              key={key}
              className="font-display font-bold text-2xl text-foreground mt-10 mb-2 pt-4 border-t border-border/40 first:border-t-0 first:pt-0"
            >
              {block.replace(/^## /, "")}
            </h2>
          );
        }
        if (block.startsWith("### ")) {
          return (
            <h3
              key={key}
              className="font-display font-semibold text-xl text-foreground mt-6 mb-1"
            >
              {block.replace(/^### /, "")}
            </h3>
          );
        }
        if (
          block.startsWith("**") &&
          block.endsWith("**") &&
          !block.includes("\n")
        ) {
          return (
            <p key={key} className="font-semibold text-foreground">
              {block.replace(/\*\*/g, "")}
            </p>
          );
        }
        // Inline bold within paragraphs
        const parts = block.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={key} className="leading-[1.85] text-foreground/85">
            {parts.map((part, j) => {
              const partKey = `${key}-part-${j}`;
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong
                    key={partKey}
                    className="font-semibold text-foreground"
                  >
                    {part.replace(/\*\*/g, "")}
                  </strong>
                );
              }
              return <span key={partKey}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

function AuthorBio({ author }: { author: string }) {
  const authorData: Record<
    string,
    { role: string; bio: string; emoji: string }
  > = {
    "Ananya Iyer": {
      role: "Senior Music Educator & Harmonium Specialist",
      bio: "Ananya has been teaching Indian classical music for over 15 years. She studied under Pandit Hariprasad Chaurasia's lineage and specializes in making classical music accessible to modern learners through digital tools.",
      emoji: "🎹",
    },
    "Ravi Shankar Das": {
      role: "Hindustani Classical Vocalist & Music Theorist",
      bio: "Ravi Shankar Das holds a PhD in Indian Musicology from Banaras Hindu University. He has performed at major classical music festivals across India and writes extensively about the philosophical dimensions of raga.",
      emoji: "🎵",
    },
    "Vikram Patel": {
      role: "Tabla Maestro & Rhythm Educator",
      bio: "Vikram trained in the Benaras and Punjab tabla gharanas. He has accompanied numerous classical and semi-classical vocalists and instrumentalists, and now teaches tabla to students worldwide through Helium Dock.",
      emoji: "🥁",
    },
    "Dr. Priya Nair": {
      role: "Music Scientist & Sound Researcher",
      bio: "Dr. Priya Nair combines her background in neuroscience with a lifelong practice of Indian classical music. Her research focuses on the measurable effects of Indian classical music elements on brain function and wellbeing.",
      emoji: "🔬",
    },
    "Arjun Mehta": {
      role: "Web Audio Engineer & Music Technology Expert",
      bio: "Arjun builds the audio engines that power Helium Dock's instruments. With expertise in Tone.js, Web Audio API, and DSP, he bridges the gap between traditional Indian music and modern browser technology.",
      emoji: "💻",
    },
  };

  const data = authorData[author] ?? {
    role: "Music Educator",
    bio: "A passionate music educator dedicated to sharing the beauty of Indian classical and world music traditions with learners at every level.",
    emoji: "🎼",
  };

  return (
    <Card className="card-elevated mt-12" data-ocid="blog.author.bio">
      <CardContent className="p-6 sm:p-8">
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">
          About the Author
        </h3>
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-3xl flex-shrink-0">
            {data.emoji}
          </div>
          <div className="space-y-1 min-w-0">
            <p className="font-display font-bold text-foreground text-lg">
              {author}
            </p>
            <p className="text-sm text-primary font-medium">{data.role}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              {data.bio}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SEOHead({
  title,
  description,
  slug,
  post,
}: {
  title: string;
  description: string;
  slug: string;
  post: BlogPost;
}) {
  const meta = getSEOMeta(title, description, `/blog/${slug}`);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    datePublished: new Date(
      typeof post.publishedAt === "bigint"
        ? Number(post.publishedAt) / 1_000_000
        : Number(post.publishedAt),
    ).toISOString(),
    publisher: {
      "@type": "Organization",
      name: "Helium Dock",
      url: "https://www.heliumdock.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": meta.url,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.heliumdock.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.heliumdock.com/blog",
      },
      { "@type": "ListItem", position: 3, name: post.title, item: meta.url },
    ],
  };

  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.url} />
      <meta property="og:type" content="article" />
      <link rel="canonical" href={meta.url} />
      <script type="application/ld+json">
        {JSON.stringify(articleSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
    </>
  );
}

export function BlogArticlePage() {
  const { slug } = useParams({ from: "/blog/$slug" });
  const { data: remotePost } = useGetBlogPostBySlug(slug);

  const staticPost = STATIC_BLOG_POSTS.find((p) => p.slug === slug);
  const post = remotePost ?? staticPost;

  const relatedPosts = STATIC_BLOG_POSTS.filter((p) => p.slug !== slug).slice(
    0,
    3,
  );

  if (!post) {
    return (
      <Layout>
        <div
          className="container mx-auto px-4 py-20 text-center space-y-5"
          data-ocid="blog.not_found"
        >
          <p className="text-6xl">📝</p>
          <h1 className="font-display font-bold text-3xl text-foreground">
            Article not found
          </h1>
          <p className="text-muted-foreground">
            The article you're looking for doesn't exist or may have been moved.
          </p>
          <Link to="/blog">
            <Button
              variant="outline"
              className="gap-2"
              data-ocid="blog.back.button"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const content = getFullContent(post);

  return (
    <Layout>
      <SEOHead
        title={post.title}
        description={post.excerpt}
        slug={slug}
        post={post}
      />

      {/* Article Header */}
      <header className="bg-card border-b border-border/50">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-1.5 text-sm text-muted-foreground mb-8"
            data-ocid="blog.breadcrumb"
          >
            <Link
              to="/"
              className="hover:text-foreground transition-colors duration-200"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <Link
              to="/blog"
              className="hover:text-foreground transition-colors duration-200"
              data-ocid="blog.breadcrumb.blog_link"
            >
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-foreground truncate max-w-48 sm:max-w-xs">
              {post.title}
            </span>
          </nav>

          {/* Category + read time */}
          <div className="flex items-center gap-3 mb-5">
            <Badge data-ocid="blog.article.category">{getCategory(post)}</Badge>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {getReadTime(post)} min read
            </span>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <BookOpen className="w-3.5 h-3.5" />
              In-depth guide
            </span>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight mb-6"
            data-ocid="blog.article.title"
          >
            {post.title}
          </motion.h1>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center text-sm">
                <User className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium text-foreground">{post.author}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(post.publishedAt)}
            </span>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
          {/* Main Content */}
          <article data-ocid="blog.article.content">
            {/* Lead excerpt */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground leading-relaxed border-l-4 border-primary pl-5 py-1 mb-8 italic"
            >
              {post.excerpt}
            </motion.p>

            <Separator className="mb-8" />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <ArticleContent content={content} />
            </motion.div>

            {/* Author Bio */}
            <AuthorBio author={post.author} />

            {/* Back to Blog */}
            <div className="mt-10 flex items-center justify-between border-t border-border/50 pt-8">
              <Link to="/blog" data-ocid="blog.article.back.link">
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Blog
                </Button>
              </Link>
              <Link to="/blog" data-ocid="blog.article.more_articles.link">
                <Button
                  variant="ghost"
                  className="gap-2 text-muted-foreground hover:text-foreground"
                >
                  More Articles
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {/* Table of contents placeholder */}
            <Card className="card-elevated">
              <CardContent className="p-5 space-y-3">
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                  Quick Navigation
                </h3>
                <nav className="space-y-1.5" data-ocid="blog.article.toc">
                  {content
                    .split(/\n\n+/)
                    .filter((b) => b.startsWith("## "))
                    .map((heading) => (
                      <p
                        key={heading.substring(3, 40)}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer flex items-start gap-2"
                      >
                        <span className="text-primary mt-0.5 flex-shrink-0">
                          ›
                        </span>
                        {heading.replace("## ", "")}
                      </p>
                    ))}
                </nav>
              </CardContent>
            </Card>

            {/* Category badge */}
            <Card className="card-elevated">
              <CardContent className="p-5 space-y-3">
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                  Article Info
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <Badge variant="secondary" className="text-xs">
                      {getCategory(post)}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Read time</span>
                    <span className="text-foreground font-medium">
                      {getReadTime(post)} min
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Published</span>
                    <span className="text-foreground font-medium text-xs">
                      {formatDate(post.publishedAt)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section
            className="mt-16 border-t border-border/50 pt-12"
            data-ocid="blog.related.section"
          >
            <h2 className="font-display font-bold text-2xl text-foreground mb-8 flex items-center gap-3">
              <span className="w-1 h-6 rounded-full bg-primary inline-block" />
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((related, i) => (
                <motion.div
                  key={related.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.35 }}
                  data-ocid={`blog.related.item.${i + 1}`}
                >
                  <BlogCard post={related} index={i} />
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </main>
    </Layout>
  );
}
