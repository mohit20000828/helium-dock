import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Music2,
  PlayCircle,
  Star,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { BlogCard } from "../components/BlogCard";
import { InstrumentCard } from "../components/InstrumentCard";
import { Layout } from "../components/Layout";
import { LessonCard } from "../components/LessonCard";
import { HarmoniumPlayer } from "../components/instruments/HarmoniumPlayer";
import { STATIC_BLOG_POSTS } from "../data/blogPosts";
import { INSTRUMENTS } from "../data/instruments";
import { LESSONS } from "../data/lessons";
import { SITE_URL, getSEOMeta } from "../lib/seo";

const seo = getSEOMeta(
  "Play Online Instruments, Learn Easily, Practice Daily",
  "Helium Dock — your all-in-one online music lab. Play Harmonium, Piano, Tabla, Guitar, and more with real audio synthesis, structured lessons, and daily practice tracking.",
  "/",
);

const JSON_LD_ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Helium Dock",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/generated/hero-music-bg.dim_1600x900.jpg`,
  sameAs: [],
};

const JSON_LD_WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Helium Dock",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Hindustani Music Student",
    quote:
      "Helium Dock completely transformed how I practice harmonium. The real-time polyphonic audio and reverb control are absolutely incredible!",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "James Okafor",
    role: "Beginner Guitarist",
    quote:
      "Finally a platform where I can actually hear what I'm playing — not just read tabs. The chord shapes and interactive fretboard are spot on.",
    rating: 5,
    avatar: "JO",
  },
  {
    name: "Sarah Chen",
    role: "Piano Teacher",
    quote:
      "I recommend Helium Dock to all my students for daily practice. The structured lessons go from absolute beginner right through to advanced ragas.",
    rating: 5,
    avatar: "SC",
  },
];

const FEATURES = [
  {
    icon: PlayCircle,
    title: "Real Audio Engine",
    desc: "Polyphonic synthesis via Tone.js — every note rings true with adjustable reverb and low latency.",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    icon: BookOpen,
    title: "Structured Curriculum",
    desc: "Beginner to Advanced paths for 9 instruments, covering sargam, alankars, ragas, and daily riyaz.",
    gradient: "from-accent/20 to-accent/5",
  },
  {
    icon: Zap,
    title: "Daily Practice",
    desc: "Track sessions, build streaks, and develop consistent habits that produce real musical results.",
    gradient: "from-primary/15 to-accent/10",
  },
];

export function HomePage() {
  useEffect(() => {
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", seo.description);

    // Inject JSON-LD schema via DOM to avoid dangerouslySetInnerHTML lint
    const injectJsonLd = (data: object, id: string) => {
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement("script");
        el.id = id;
        el.setAttribute("type", "application/ld+json");
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(data);
    };
    injectJsonLd(JSON_LD_ORGANIZATION, "jsonld-organization");
    injectJsonLd(JSON_LD_WEBSITE, "jsonld-website");

    return () => {
      document.getElementById("jsonld-organization")?.remove();
      document.getElementById("jsonld-website")?.remove();
    };
  }, []);

  return (
    <Layout>
      {/* JSON-LD schemas are injected via useEffect into document.head */}

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden min-h-[92vh] flex items-center"
        data-ocid="home.hero.section"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-music-bg.dim_1600x900.jpg')",
          }}
        />
        {/* Deep gradient overlay — deep indigo/amber */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, oklch(0.1 0.06 272 / 0.92) 0%, oklch(0.15 0.08 285 / 0.85) 50%, oklch(0.12 0.04 52 / 0.78) 100%)",
          }}
        />
        {/* Subtle ambient glow */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.55 0.22 272 / 0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.72 0.15 52 / 0.12) 0%, transparent 70%)",
          }}
        />

        <div className="relative w-full container mx-auto px-4 py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-4xl mx-auto space-y-7"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium"
              style={{
                background: "oklch(0.74 0.15 52 / 0.12)",
                borderColor: "oklch(0.74 0.15 52 / 0.3)",
                color: "oklch(0.82 0.18 62)",
              }}
            >
              <Music2 className="w-4 h-4" />
              Your Online Music Lab — 9 Instruments, Real Audio
            </motion.div>

            {/* Headline */}
            <h1
              className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight"
              style={{ color: "oklch(0.96 0.01 272)" }}
            >
              Play Online{" "}
              <span className="text-gradient-accent">Instruments</span>,{" "}
              <br className="hidden sm:block" />
              Learn Easily,{" "}
              <span className="text-gradient-primary">Practice Daily</span>
            </h1>

            {/* Subtext */}
            <p
              className="text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed"
              style={{ color: "oklch(0.78 0.02 272)" }}
            >
              Master Harmonium, Piano, Tabla, Guitar, and more — with polyphonic
              real-audio synthesis, structured lessons from beginner to
              advanced, and built-in daily riyaz tracking.
            </p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-2"
            >
              <Button
                size="lg"
                className="gradient-primary-bg text-primary-foreground shadow-elevated hover:opacity-90 transition-smooth gap-2 font-semibold text-base px-8 py-6"
                asChild
                data-ocid="hero.start_playing.button"
              >
                <Link to="/instruments">
                  Start Playing <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 font-semibold text-base px-8 py-6 transition-smooth"
                style={{
                  borderColor: "oklch(0.74 0.15 52 / 0.4)",
                  color: "oklch(0.82 0.18 62)",
                  background: "oklch(0.74 0.15 52 / 0.08)",
                }}
                asChild
                data-ocid="hero.view_lessons.button"
              >
                <Link to="/lessons">
                  View Lessons <BookOpen className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>

            {/* Social proof pill */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm"
              style={{ color: "oklch(0.62 0.03 272)" }}
            >
              ✦ No signup needed &nbsp;·&nbsp; ✦ Completely free &nbsp;·&nbsp; ✦
              Works on all devices
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURE HIGHLIGHTS ── */}
      <section
        className="bg-muted/30 border-y border-border py-16"
        data-ocid="home.features.section"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                <Card className="card-elevated h-full hover:shadow-elevated transition-smooth hover:-translate-y-1">
                  <CardContent className="p-7 flex flex-col gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center`}
                    >
                      <f.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      {f.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {f.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HARMONIUM LIVE PREVIEW ── */}
      <section
        className="py-20 bg-background"
        data-ocid="home.harmonium_preview.section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium">
              🎹 Live Instrument Demo
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Try Our{" "}
              <span className="text-gradient-accent">Harmonium Online</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base">
              Click or touch any key to hear real harmonium audio — polyphonic,
              with optional reverb. No plugins or downloads required.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <Card className="card-elevated overflow-hidden">
              <CardContent className="p-6 sm:p-8">
                <HarmoniumPlayer />
              </CardContent>
            </Card>
          </motion.div>

          <div className="text-center mt-8">
            <Button
              variant="outline"
              asChild
              data-ocid="home.open_full_harmonium.button"
            >
              <Link
                to="/instruments/$id"
                params={{ id: "harmonium" }}
                className="gap-2"
              >
                Open Full Harmonium <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── ALL INSTRUMENTS ── */}
      <section
        className="py-20 bg-muted/30 border-y border-border"
        data-ocid="home.instruments.section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 space-y-3"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Explore All{" "}
              <span className="text-gradient-primary">Instruments</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From classical Indian harmonium to modern drum pads — 9 fully
              playable instruments, all in your browser with real sound.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INSTRUMENTS.map((inst, i) => (
              <motion.div
                key={inst.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
              >
                <InstrumentCard instrument={inst} index={i} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LESSONS CTA ── */}
      <section className="py-20 bg-background" data-ocid="home.lessons.section">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 space-y-3"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Start Your{" "}
              <span className="text-gradient-accent">Music Journey</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A clear curriculum from your very first note to advanced ragas.
              Structured for every level — beginner, intermediate, and beyond.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {LESSONS.slice(0, 3).map((lesson, i) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
              >
                <LessonCard lesson={lesson} index={i} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button
              size="lg"
              className="gradient-primary-bg text-primary-foreground shadow-elevated hover:opacity-90 transition-smooth gap-2 font-semibold"
              asChild
              data-ocid="home.browse_lessons.button"
            >
              <Link to="/lessons">
                Browse Full Curriculum <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        className="py-20 bg-muted/30 border-y border-border"
        data-ocid="home.testimonials.section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 space-y-2"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Loved by <span className="text-gradient-primary">Musicians</span>{" "}
              Everywhere
            </h2>
            <p className="text-muted-foreground">
              Real stories from students, teachers, and enthusiasts.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{
                  opacity: 0,
                  x: i === 0 ? -20 : i === 2 ? 20 : 0,
                  y: i === 1 ? 20 : 0,
                }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                <Card
                  className="card-elevated h-full hover:shadow-elevated transition-smooth hover:-translate-y-1"
                  data-ocid={`home.testimonial.item.${i + 1}`}
                >
                  <CardContent className="p-7 flex flex-col gap-5">
                    {/* Stars */}
                    <div className="flex gap-1">
                      {Array.from({ length: t.rating }, (_, j) => (
                        <Star
                          key={`${t.name}-star-${j}`}
                          className="w-4 h-4 fill-accent text-accent"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-sm text-muted-foreground italic leading-relaxed flex-1">
                      "{t.quote}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                      <div
                        className="w-9 h-9 rounded-full gradient-primary-bg flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0"
                        aria-hidden="true"
                      >
                        {t.avatar}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-foreground font-display truncate">
                          {t.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── YOUTUBE EMBED ── */}
      <section className="py-20 bg-background" data-ocid="home.youtube.section">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 space-y-3"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Watch & <span className="text-gradient-accent">Learn</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              See Helium Dock in action — guided lessons, raga explorations, and
              instrument tutorials from our educators.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden border border-border shadow-elevated"
            style={{ paddingBottom: "56.25%" }}
          >
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Helium Dock — Watch & Learn"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              data-ocid="home.youtube.embed"
            />
          </motion.div>
        </div>
      </section>

      {/* ── BLOG PREVIEW ── */}
      <section
        className="py-20 bg-muted/30 border-y border-border"
        data-ocid="home.blog.section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 space-y-3"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              From Our <span className="text-gradient-primary">Music Blog</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Deep dives into Indian classical music, instrument guides, and
              practice tips from our educators.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {STATIC_BLOG_POSTS.slice(0, 3).map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
              >
                <BlogCard post={post} index={i} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              asChild
              data-ocid="home.view_all_posts.button"
            >
              <Link to="/blog" className="gap-2">
                View All Articles <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA BANNER ── */}
      <section
        className="relative overflow-hidden py-24"
        data-ocid="home.final_cta.section"
      >
        {/* Gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.22 0.08 272) 0%, oklch(0.18 0.06 280) 50%, oklch(0.2 0.05 52) 100%)",
          }}
        />
        {/* Ambient glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] rounded-full blur-[100px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.68 0.18 272 / 0.2) 0%, transparent 70%)",
          }}
        />

        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 max-w-2xl mx-auto"
          >
            <h2
              className="font-display font-bold text-3xl sm:text-5xl leading-tight"
              style={{ color: "oklch(0.96 0.01 272)" }}
            >
              Start Your Music Journey{" "}
              <span className="text-gradient-accent">Today</span>
            </h2>
            <p style={{ color: "oklch(0.72 0.03 272)" }} className="text-lg">
              No downloads. No signup required. Just open any instrument and
              start playing — completely free, right in your browser.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Button
                size="lg"
                className="gradient-primary-bg text-primary-foreground shadow-elevated hover:opacity-90 gap-2 font-semibold text-base px-8 py-6 transition-smooth"
                asChild
                data-ocid="home.final_cta_play.button"
              >
                <Link to="/instruments">
                  Play Now — It's Free <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 font-semibold text-base px-8 py-6 transition-smooth"
                style={{
                  borderColor: "oklch(0.74 0.15 52 / 0.35)",
                  color: "oklch(0.82 0.18 62)",
                  background: "oklch(0.74 0.15 52 / 0.07)",
                }}
                asChild
                data-ocid="home.final_cta_lessons.button"
              >
                <Link to="/lessons">
                  Browse Lessons <BookOpen className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
