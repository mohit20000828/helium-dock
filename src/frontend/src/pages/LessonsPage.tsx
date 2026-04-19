import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { useEffect } from "react";
import { Layout } from "../components/Layout";
import { LessonCard } from "../components/LessonCard";
import { LESSONS } from "../data/lessons";
import { SITE_NAME, SITE_URL, getSEOMeta } from "../lib/seo";

// ── SEO meta ──────────────────────────────────────────────────────────────────
const SEO = getSEOMeta(
  "Music Lessons & Curriculum",
  "Structured music lessons from beginner sargam to advanced raga improvisation. Learn harmonium, tabla, guitar, piano and more with Helium Dock's step-by-step curriculum.",
  "/lessons",
);

// ── JSON-LD schemas ───────────────────────────────────────────────────────────
const COURSE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Helium Dock Music Curriculum",
  description: SEO.description,
  provider: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  hasCourseInstance: [
    {
      "@type": "CourseInstance",
      name: "Music Fundamentals & Notes",
      description:
        "Master sargam (Sa Re Ga Ma Pa Dha Ni), note positions, and basic music theory for all instruments.",
      courseMode: "online",
    },
    {
      "@type": "CourseInstance",
      name: "Alankars & Exercises",
      description:
        "Systematic alankar patterns to develop speed, finger agility, voice control, and muscle memory.",
      courseMode: "online",
    },
    {
      "@type": "CourseInstance",
      name: "Ragas & Compositions",
      description:
        "Deep exploration of Indian classical ragas — aroha, avaroha, characteristic phrases, and bandish.",
      courseMode: "online",
    },
    {
      "@type": "CourseInstance",
      name: "Improvisation & Creativity",
      description:
        "Alap, jod, jhala, taan — learn to spontaneously develop musical ideas in classical and contemporary styles.",
      courseMode: "online",
    },
    {
      "@type": "CourseInstance",
      name: "Daily Riyaz (Practice)",
      description:
        "Guided daily practice routines to build consistency, discipline, and steady musical growth.",
      courseMode: "online",
    },
  ],
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Lessons",
      item: `${SITE_URL}/lessons`,
    },
  ],
};

// ── Filter tabs ───────────────────────────────────────────────────────────────
const FILTERS = [
  { key: "all", label: "All Levels" },
  { key: "Beginner", label: "Beginner" },
  { key: "Intermediate", label: "Intermediate" },
  { key: "Advanced", label: "Advanced" },
] as const;
type LevelFilter = (typeof FILTERS)[number]["key"];

// ── Curriculum modules ────────────────────────────────────────────────────────
const CURRICULUM_MODULES = [
  {
    number: "01",
    title: "Music Fundamentals & Notes",
    description:
      "Master the sargam — Sa Re Ga Ma Pa Dha Ni. Learn note positions, intervals, and basic music theory that applies to every instrument.",
    icon: "🎵",
    tag: "Foundation",
    tagStyle: "bg-chart-4/15 text-chart-4 border-chart-4/30",
  },
  {
    number: "02",
    title: "Alankars & Exercises",
    description:
      "Systematic alankar patterns to build speed, finger agility, voice control, and muscle memory across all 7 swaras.",
    icon: "🎯",
    tag: "Technique",
    tagStyle: "bg-primary/15 text-primary border-primary/30",
  },
  {
    number: "03",
    title: "Ragas & Compositions",
    description:
      "Explore the rich world of Indian classical ragas — aroha-avaroha, characteristic phrases, emotions (rasa), and traditional bandish.",
    icon: "🎼",
    tag: "Intermediate",
    tagStyle: "bg-accent/15 text-accent border-accent/30",
  },
  {
    number: "04",
    title: "Improvisation & Creativity",
    description:
      "Understand alap, jod, jhala, and taan. Develop the ability to spontaneously weave musical ideas within a raga's grammar.",
    icon: "✨",
    tag: "Advanced",
    tagStyle: "bg-chart-5/15 text-chart-5 border-chart-5/30",
  },
  {
    number: "05",
    title: "Daily Riyaz (Practice)",
    description:
      "Build a consistent practice routine. Structured daily riyaz covering warm-ups, alankars, raga exploration, and creative play.",
    icon: "🔁",
    tag: "Ongoing",
    tagStyle: "bg-chart-3/15 text-chart-3 border-chart-3/30",
  },
] as const;

// ── Component ─────────────────────────────────────────────────────────────────
export function LessonsPage() {
  const [level, setLevel] = useState<LevelFilter>("all");

  // Inject JSON-LD schemas
  useEffect(() => {
    const courseScript = document.createElement("script");
    courseScript.type = "application/ld+json";
    courseScript.id = "course-schema";
    courseScript.text = JSON.stringify(COURSE_SCHEMA);

    const breadcrumbScript = document.createElement("script");
    breadcrumbScript.type = "application/ld+json";
    breadcrumbScript.id = "breadcrumb-schema";
    breadcrumbScript.text = JSON.stringify(BREADCRUMB_SCHEMA);

    document.head.appendChild(courseScript);
    document.head.appendChild(breadcrumbScript);

    // Update document title & meta
    document.title = SEO.title;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      (metaDesc as HTMLMetaElement).name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", SEO.description);

    return () => {
      document.getElementById("course-schema")?.remove();
      document.getElementById("breadcrumb-schema")?.remove();
    };
  }, []);

  const filtered =
    level === "all"
      ? LESSONS
      : LESSONS.filter((l) => l.level === (level as string));

  const beginner = LESSONS.filter((l) => l.level === "Beginner");
  const intermediate = LESSONS.filter((l) => l.level === "Intermediate");
  const advanced = LESSONS.filter((l) => l.level === "Advanced");

  return (
    <Layout>
      {/* ── Breadcrumb ──────────────────────────────────────────────────────── */}
      <nav className="container mx-auto px-4 pt-6 pb-0" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm text-muted-foreground">
          <li>
            <Link
              to="/"
              className="hover:text-foreground transition-colors"
              data-ocid="lessons.breadcrumb.home_link"
            >
              Home
            </Link>
          </li>
          <li className="select-none">/</li>
          <li className="text-foreground font-medium">Lessons</li>
        </ol>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section
        className="relative py-20 overflow-hidden"
        data-ocid="lessons.hero.section"
      >
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-accent/8 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Badge
              variant="outline"
              className="mb-4 text-xs font-medium bg-primary/10 text-primary border-primary/30 px-3 py-1"
            >
              📚 Structured Learning Path
            </Badge>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-5 leading-tight">
              Learn Music{" "}
              <span className="text-gradient-primary">Step by Step</span>
            </h1>

            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              A carefully structured curriculum that takes you from your very
              first note all the way to advanced raga improvisation. Each lesson
              builds on the last — no gaps, no guesswork.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              {[
                { icon: "🎓", label: `${LESSONS.length} Lessons` },
                { icon: "📈", label: "3 Skill Levels" },
                { icon: "🎹", label: "Multiple Instruments" },
                { icon: "⏱️", label: "Self-paced" },
              ].map(({ icon, label }) => (
                <span key={label} className="flex items-center gap-1.5">
                  <span>{icon}</span>
                  <span className="font-medium text-foreground">{label}</span>
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Curriculum Modules ──────────────────────────────────────────────── */}
      <section
        className="py-16 bg-muted/30"
        data-ocid="lessons.curriculum.section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground mb-3">
              Curriculum Overview
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Five comprehensive modules — from musical foundations to
              expressive mastery.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {CURRICULUM_MODULES.map((mod, i) => (
              <motion.div
                key={mod.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                data-ocid={`lessons.module.item.${i + 1}`}
              >
                <Card className="h-full card-elevated hover:shadow-elevated transition-smooth hover:-translate-y-1 border border-border/60">
                  <CardContent className="p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{mod.icon}</span>
                      <span className="font-mono text-xs font-bold text-muted-foreground bg-muted rounded px-1.5 py-0.5">
                        {mod.number}
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs w-fit ${mod.tagStyle}`}
                    >
                      {mod.tag}
                    </Badge>
                    <div>
                      <h3 className="font-display font-semibold text-sm text-foreground leading-snug mb-1.5">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {mod.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lesson Filter + Grid ────────────────────────────────────────────── */}
      <section
        className="py-16 bg-background"
        data-ocid="lessons.browse.section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground mb-3">
              Browse All Lessons
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Filter by skill level and dive straight in.
            </p>
          </motion.div>

          {/* Filter tabs */}
          <div
            className="flex flex-wrap gap-2 justify-center mb-10"
            role="tablist"
            aria-label="Filter lessons by level"
          >
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={level === f.key}
                onClick={() => setLevel(f.key)}
                data-ocid={`lessons.filter.${f.key.toLowerCase()}`}
                className={[
                  "px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  level === f.key
                    ? "gradient-primary-bg text-primary-foreground border-transparent shadow-sm"
                    : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
                ].join(" ")}
              >
                {f.label}
                <span className="ml-1.5 text-xs opacity-70">
                  {f.key === "all"
                    ? LESSONS.length
                    : LESSONS.filter((l) => l.level === f.key).length}
                </span>
              </button>
            ))}
          </div>

          {/* Lesson grid — grouped by level when "all" selected */}
          {level === "all" ? (
            <div className="space-y-12" data-ocid="lessons.grouped.list">
              {[
                { title: "Beginner", icon: "🌱", items: beginner },
                { title: "Intermediate", icon: "📈", items: intermediate },
                { title: "Advanced", icon: "🏆", items: advanced },
              ].map(({ title, icon, items }) =>
                items.length === 0 ? null : (
                  <div key={title}>
                    <div className="flex items-center gap-2 mb-5">
                      <span className="text-lg">{icon}</span>
                      <h3 className="font-display font-semibold text-lg text-foreground">
                        {title}
                      </h3>
                      <Badge variant="outline" className="text-xs ml-1">
                        {items.length} lessons
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {items.map((lesson, i) => (
                        <motion.div
                          key={lesson.id}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.06, duration: 0.35 }}
                        >
                          <LessonCard lesson={lesson} index={i} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ),
              )}
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="lessons.filtered.list"
            >
              {filtered.length === 0 ? (
                <div
                  className="col-span-full text-center py-16 text-muted-foreground"
                  data-ocid="lessons.empty_state"
                >
                  <p className="text-4xl mb-3">🎵</p>
                  <p className="font-medium text-foreground mb-1">
                    No lessons yet for this level
                  </p>
                  <p className="text-sm">Check back soon — more are coming.</p>
                </div>
              ) : (
                filtered.map((lesson, i) => (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.35 }}
                  >
                    <LessonCard lesson={lesson} index={i} />
                  </motion.div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────────────────── */}
      <section className="py-14 bg-muted/40" data-ocid="lessons.cta.section">
        <div className="container mx-auto px-4">
          <motion.div
            className="rounded-2xl gradient-primary-bg p-8 sm:p-12 text-center text-primary-foreground relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,_white_0%,_transparent_60%)]" />
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-3 relative z-10">
              Ready to Start Your Journey?
            </h2>
            <p className="opacity-90 max-w-lg mx-auto mb-6 relative z-10">
              Jump into the instruments and play along with your lessons. Real
              sounds, zero downloads.
            </p>
            <Link
              to="/instruments"
              className="inline-flex items-center gap-2 bg-background text-foreground font-semibold px-6 py-3 rounded-full hover:bg-background/90 transition-smooth shadow-md"
              data-ocid="lessons.cta.instruments_link"
            >
              Explore Instruments 🎹
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
