import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { InstrumentCard } from "../components/InstrumentCard";
import { Layout } from "../components/Layout";
import { INSTRUMENTS } from "../data/instruments";
import { SITE_URL, getSEOMeta } from "../lib/seo";
import type { Instrument } from "../types";

// ─── SEO ────────────────────────────────────────────────────────────────────
const meta = getSEOMeta(
  "Online Music Instruments",
  "Play 9 online music instruments in your browser — Harmonium, Tabla, Piano, Guitar, Synth and more. No downloads, real audio synthesis, mobile-friendly.",
  "/instruments",
);

const JSON_LD = JSON.stringify({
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
      name: "Instruments",
      item: `${SITE_URL}/instruments`,
    },
  ],
});

// ─── Filter categories ───────────────────────────────────────────────────────
type FilterTab = "all" | "indian-classical" | "western" | "electronic";

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "indian-classical", label: "Indian Classical" },
  { id: "western", label: "Western" },
  { id: "electronic", label: "Electronic" },
];

// Map our instrument categories to display filter tabs
const CATEGORY_TO_FILTER: Record<Instrument["category"], FilterTab> = {
  classical: "indian-classical",
  percussion: "indian-classical",
  string: "western",
  wind: "western",
  electronic: "electronic",
  voice: "indian-classical",
};

// ─── Stats ────────────────────────────────────────────────────────────────────
const STATS = [
  { value: "9", label: "Instruments" },
  { value: "100%", label: "Browser-based" },
  { value: "0", label: "Downloads needed" },
  { value: "Free", label: "Forever" },
];

export function InstrumentsPage() {
  const [filter, setFilter] = useState<FilterTab>("all");

  // Inject SEO meta + JSON-LD on mount
  useEffect(() => {
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);

    let script = document.getElementById(
      "instruments-jsonld",
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "instruments-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON_LD;

    return () => {
      document.getElementById("instruments-jsonld")?.remove();
    };
  }, []);

  const filtered =
    filter === "all"
      ? INSTRUMENTS
      : INSTRUMENTS.filter(
          (inst) => CATEGORY_TO_FILTER[inst.category] === filter,
        );

  return (
    <Layout>
      {/* ── Hero header ─────────────────────────────────────────── */}
      <section
        className="bg-card border-b border-border/60"
        data-ocid="instruments.header.section"
      >
        <div className="container mx-auto px-4 py-14 sm:py-20">
          <motion.div
            className="max-w-3xl mx-auto text-center space-y-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-xs text-muted-foreground"
            >
              <a href="/" className="hover:text-primary transition-colors">
                Home
              </a>
              <span aria-hidden>/</span>
              <span className="text-foreground font-medium">Instruments</span>
            </nav>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">
              Online{" "}
              <span className="text-gradient-primary">Music Instruments</span>
            </h1>

            <p className="text-muted-foreground text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
              Explore our full collection of playable instruments — from Indian
              classical to electronic production tools. Every instrument runs
              live in your browser with real audio synthesis powered by Tone.js.
              No app installs, no plugins, no fees.
            </p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-background rounded-xl border border-border/60 p-4 text-center"
              >
                <div className="font-display font-bold text-2xl text-primary">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Intro + filters + grid ───────────────────────────────── */}
      <section
        className="bg-background"
        data-ocid="instruments.listing.section"
      >
        <div className="container mx-auto px-4 py-12">
          {/* Intro paragraph */}
          <motion.p
            className="text-muted-foreground max-w-2xl mx-auto text-center leading-relaxed mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            Whether you're a complete beginner or a seasoned musician, Helium
            Dock gives you a dedicated practice space in your browser. Learn
            scales on the Harmonium, master tabla bols, build chord progressions
            on Piano or Guitar, and explore the world of ragas — all without
            leaving this page.
          </motion.p>

          {/* Filter tabs */}
          <div
            className="flex flex-wrap gap-2 justify-center mb-10"
            role="tablist"
            aria-label="Filter instruments by category"
          >
            {FILTER_TABS.map((tab) => (
              <Button
                key={tab.id}
                role="tab"
                aria-selected={filter === tab.id}
                variant={filter === tab.id ? "default" : "outline"}
                size="sm"
                className={
                  filter === tab.id
                    ? "gradient-primary-bg text-primary-foreground border-0 shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }
                onClick={() => setFilter(tab.id)}
                data-ocid={`instruments.filter.${tab.id}`}
              >
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Instruments grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {filtered.map((inst: Instrument, i) => (
                <motion.div
                  key={inst.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.35 }}
                >
                  <InstrumentCard instrument={inst} index={i} />
                </motion.div>
              ))}

              {filtered.length === 0 && (
                <motion.div
                  className="col-span-full text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  data-ocid="instruments.empty_state"
                >
                  <p className="text-muted-foreground text-lg">
                    No instruments found in this category.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => setFilter("all")}
                    data-ocid="instruments.filter.reset_button"
                  >
                    Show all instruments
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── CTA band ─────────────────────────────────────────────── */}
      <section className="bg-muted/40 border-t border-border/60">
        <div className="container mx-auto px-4 py-14 text-center space-y-4">
          <motion.h2
            className="font-display font-bold text-2xl sm:text-3xl text-foreground"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            Start with the{" "}
            <span className="text-gradient-primary">Harmonium</span>
          </motion.h2>
          <motion.p
            className="text-muted-foreground max-w-md mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            Our most popular instrument. Perfect for beginners learning sargam
            or advanced players practising ragas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <a
              href="/instruments/harmonium"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary-bg text-primary-foreground font-semibold text-sm shadow-sm hover:opacity-90 transition-smooth"
              data-ocid="instruments.harmonium_cta.link"
            >
              🎹 Play Harmonium Now
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
