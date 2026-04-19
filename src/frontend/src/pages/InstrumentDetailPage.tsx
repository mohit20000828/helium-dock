import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Lightbulb, Music2, RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { DemoPlayer } from "../components/DemoPlayer";
import { InstrumentCard } from "../components/InstrumentCard";
import { Layout } from "../components/Layout";
import { ReverbControl } from "../components/ReverbControl";
import { DrumPadPlayer } from "../components/instruments/DrumPadPlayer";
import { GuitarPlayer } from "../components/instruments/GuitarPlayer";
import { HarmoniumPlayer } from "../components/instruments/HarmoniumPlayer";
import { PianoPlayer } from "../components/instruments/PianoPlayer";
import { RagaTrainer } from "../components/instruments/RagaTrainer";
import { SynthPlayer } from "../components/instruments/SynthPlayer";
import { TablaPlayer } from "../components/instruments/TablaPlayer";
import { TanpuraPlayer } from "../components/instruments/TanpuraPlayer";
import { VoiceTrainer } from "../components/instruments/VoiceTrainer";
import { INSTRUMENTS } from "../data/instruments";
import { useLandscape } from "../hooks/useLandscape";
import type { NoteSequence } from "../types";

// ─── Player map ──────────────────────────────────────────────────────────────

const INSTRUMENT_COMPONENTS: Record<string, React.ComponentType> = {
  harmonium: HarmoniumPlayer,
  tabla: TablaPlayer,
  tanpura: TanpuraPlayer,
  piano: PianoPlayer,
  "drum-pad": DrumPadPlayer,
  guitar: GuitarPlayer,
  synth: SynthPlayer,
  "voice-trainer": VoiceTrainer,
  "raga-trainer": RagaTrainer,
};

// ─── Tips ────────────────────────────────────────────────────────────────────

const INSTRUMENT_TIPS: Record<string, string[]> = {
  harmonium: [
    "Keep a steady bellows pressure for consistent tone — avoid pumping too fast.",
    "Practice Sa-Re-Ga-Ma scales slowly before attempting full ragas.",
    "Use the drone switch to hold the tonic note while practicing melody.",
    "Try playing with your right hand while managing bellows with the left.",
    "Start in the middle octave and expand range as your muscle memory grows.",
  ],
  tabla: [
    "Begin with the basic 'dha dhin dhin dha' teentaal pattern at 60 BPM.",
    "Strike the bayan (left drum) near the center for a deep resonant boom.",
    "The dayan (right drum) responds to finger placement — edge strikes are crisper.",
    "Muting technique: press your palm lightly after each stroke for staccato sound.",
    "Use the metronome to lock your timing before increasing tempo.",
  ],
  tanpura: [
    "Tune all four strings before playing — accuracy makes a huge difference.",
    "Play each string in a relaxed rolling pattern: Pa→Ma→Ga→Sa.",
    "Let each string ring fully before moving to the next.",
    "The tanpura drone creates overtones — listen for the subtle harmonic shimmer.",
    "Use the tanpura while practicing vocals or any melodic instrument.",
  ],
  piano: [
    "Keep your wrists relaxed and slightly elevated above the keys.",
    "Practice scales with a metronome to build speed and evenness.",
    "Use the sustain pedal sparingly — over-pedaling muddies the sound.",
    "Play with fingertips curved slightly, never flat fingers.",
    "Sight-read new pieces slowly, hands separately before combining.",
  ],
  "drum-pad": [
    "Start with a simple kick-snare pattern before adding hi-hats.",
    "Swing the timing slightly (quantize at 70%) for a more human groove.",
    "Layer sounds by triggering multiple pads in quick succession.",
    "Use velocity variation — hit some pads harder to add dynamics.",
    "Build a beat in layers: kick first, then snare, hi-hat, then percussion.",
  ],
  guitar: [
    "Press strings close to the fret for a clean tone with less effort.",
    "Anchor your strumming hand on the body for control and consistency.",
    "Barre chords take time — keep practicing F major until it rings clearly.",
    "Use alternate picking (down-up-down-up) for faster single-note runs.",
    "Tune up: a guitar in tune inspires; one out of tune discourages.",
  ],
  synth: [
    "Start with a simple sine wave and shape it with the ADSR envelope.",
    "Low-pass filter cutoff is your most expressive real-time control.",
    "Detune two oscillators slightly apart for a rich, chorus-like sound.",
    "LFO on filter cutoff creates a classic synth wobble effect.",
    "Layer a sub-oscillator one octave below for added bass depth.",
  ],
  "voice-trainer": [
    "Warm up with lip trills (buzzing lips on a scale) before singing.",
    "Breathe from the diaphragm — put a hand on your belly and feel it expand.",
    "Keep the back of the throat open, like you're about to yawn.",
    "Match pitch with the reference tone before moving on each exercise.",
    "Record yourself and listen back — ear training is key to improvement.",
  ],
  "raga-trainer": [
    "Learn the aroha (ascending) and avaroha (descending) of each raga first.",
    "Identify the vadi (dominant) and samvadi (sub-dominant) notes of the raga.",
    "Practice characteristic phrases (pakad) to internalize the raga's mood.",
    "Listen to recordings of masters playing the raga before practicing.",
    "Ragas have time and season associations — explore these to deepen expression.",
  ],
};

// ─── Demo sequences ──────────────────────────────────────────────────────────

const DEMO_SEQUENCES: Record<string, NoteSequence> = {
  harmonium: [
    { note: "Sa", time: 0, duration: 0.5 },
    { note: "Re", time: 0.6, duration: 0.5 },
    { note: "Ga", time: 1.2, duration: 0.5 },
    { note: "Ma", time: 1.8, duration: 0.5 },
    { note: "Pa", time: 2.4, duration: 0.5 },
    { note: "Dha", time: 3.0, duration: 0.5 },
    { note: "Ni", time: 3.6, duration: 0.5 },
    { note: "Sa'", time: 4.2, duration: 1.0 },
  ],
  tabla: [
    { note: "Dha", time: 0, duration: 0.3 },
    { note: "Dhin", time: 0.4, duration: 0.3 },
    { note: "Dhin", time: 0.8, duration: 0.3 },
    { note: "Dha", time: 1.2, duration: 0.3 },
    { note: "Dha", time: 1.6, duration: 0.3 },
    { note: "Tin", time: 2.0, duration: 0.3 },
    { note: "Tin", time: 2.4, duration: 0.3 },
    { note: "Ta", time: 2.8, duration: 0.3 },
  ],
  tanpura: [
    { note: "Pa", time: 0, duration: 1.5 },
    { note: "Ma", time: 1.6, duration: 1.5 },
    { note: "Ga", time: 3.2, duration: 1.5 },
    { note: "Sa", time: 4.8, duration: 2.0 },
  ],
  piano: [
    { note: "C4", time: 0, duration: 0.4 },
    { note: "E4", time: 0.5, duration: 0.4 },
    { note: "G4", time: 1.0, duration: 0.4 },
    { note: "C5", time: 1.5, duration: 0.8 },
    { note: "B4", time: 2.4, duration: 0.4 },
    { note: "A4", time: 2.9, duration: 0.4 },
    { note: "G4", time: 3.4, duration: 0.4 },
    { note: "C4", time: 3.9, duration: 1.0 },
  ],
  "drum-pad": [
    { note: "Kick", time: 0, duration: 0.3 },
    { note: "Hi-Hat", time: 0.25, duration: 0.2 },
    { note: "Snare", time: 0.5, duration: 0.3 },
    { note: "Hi-Hat", time: 0.75, duration: 0.2 },
    { note: "Kick", time: 1.0, duration: 0.3 },
    { note: "Hi-Hat", time: 1.25, duration: 0.2 },
    { note: "Snare", time: 1.5, duration: 0.3 },
    { note: "Open Hat", time: 1.75, duration: 0.4 },
  ],
  guitar: [
    { note: "E2", time: 0, duration: 0.6 },
    { note: "A2", time: 0.7, duration: 0.6 },
    { note: "D3", time: 1.4, duration: 0.6 },
    { note: "G3", time: 2.1, duration: 0.6 },
    { note: "B3", time: 2.8, duration: 0.6 },
    { note: "E4", time: 3.5, duration: 1.0 },
  ],
  synth: [
    { note: "A3", time: 0, duration: 0.5 },
    { note: "C4", time: 0.6, duration: 0.5 },
    { note: "E4", time: 1.2, duration: 0.5 },
    { note: "G4", time: 1.8, duration: 0.5 },
    { note: "F4", time: 2.4, duration: 0.5 },
    { note: "D4", time: 3.0, duration: 0.5 },
    { note: "B3", time: 3.6, duration: 0.5 },
    { note: "A3", time: 4.2, duration: 1.2 },
  ],
  "voice-trainer": [
    { note: "Sa", time: 0, duration: 0.8 },
    { note: "Re", time: 0.9, duration: 0.8 },
    { note: "Ga", time: 1.8, duration: 0.8 },
    { note: "Ma", time: 2.7, duration: 0.8 },
    { note: "Pa", time: 3.6, duration: 1.2 },
  ],
  "raga-trainer": [
    { note: "Sa", time: 0, duration: 0.6 },
    { note: "Ga", time: 0.7, duration: 0.6 },
    { note: "Ma", time: 1.4, duration: 0.6 },
    { note: "Pa", time: 2.1, duration: 0.6 },
    { note: "Ni", time: 2.8, duration: 0.6 },
    { note: "Sa'", time: 3.5, duration: 1.0 },
    { note: "Pa", time: 4.6, duration: 0.6 },
    { note: "Sa", time: 5.3, duration: 1.5 },
  ],
};

// ─── Category color map ───────────────────────────────────────────────────────

const CATEGORY_COLORS: Record<string, string> = {
  classical: "bg-primary/15 text-primary border-primary/25",
  percussion: "bg-accent/15 text-accent border-accent/25",
  string: "bg-chart-3/15 text-chart-3 border-chart-3/25",
  wind: "bg-chart-4/15 text-chart-4 border-chart-4/25",
  electronic: "bg-chart-5/15 text-chart-5 border-chart-5/25",
  voice: "bg-chart-2/15 text-chart-2 border-chart-2/25",
};

// ─── Component ────────────────────────────────────────────────────────────────

export function InstrumentDetailPage() {
  const { id } = useParams({ from: "/instruments/$id" });
  const instrument = INSTRUMENTS.find((i) => i.id === id);
  const PlayerComponent = INSTRUMENT_COMPONENTS[id];
  const { isPortraitMobile } = useLandscape();

  function handleRotateClick() {
    const orientation = screen.orientation as ScreenOrientation & {
      lock?: (o: string) => Promise<void>;
    };
    if (orientation && typeof orientation.lock === "function") {
      orientation.lock("landscape").catch(() => {
        toast("Rotate your device sideways for the best experience", {
          duration: 4000,
        });
      });
    } else {
      toast("Rotate your device sideways for the best experience", {
        duration: 4000,
      });
    }
  }

  // Related instruments: up to 3 others, same category first
  const relatedInstruments = INSTRUMENTS.filter((i) => i.id !== id)
    .sort((a, b) => {
      if (instrument && a.category === instrument.category) return -1;
      if (instrument && b.category === instrument.category) return 1;
      return 0;
    })
    .slice(0, 3);

  const tips = INSTRUMENT_TIPS[id] ?? [];
  const demoSequence = DEMO_SEQUENCES[id] ?? [];

  // JSON-LD breadcrumb
  const breadcrumbJsonLd = instrument
    ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.heliumdock.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Instruments",
            item: "https://www.heliumdock.com/instruments",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: instrument.name,
            item: `https://www.heliumdock.com/instruments/${instrument.id}`,
          },
        ],
      })
    : null;

  // ── Not found ──────────────────────────────────────────────────────────────

  if (!instrument || !PlayerComponent) {
    return (
      <Layout>
        <div
          className="container mx-auto px-4 py-24 text-center space-y-5"
          data-ocid="instrument.not_found"
        >
          <p className="text-6xl">🎵</p>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Instrument not found
          </h1>
          <p className="text-muted-foreground text-sm">
            We couldn't find an instrument with id "{id}".
          </p>
          <Link
            to="/instruments"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors-fast"
            data-ocid="instrument.back.link"
          >
            <ArrowLeft className="w-4 h-4" />
            Browse all instruments
          </Link>
        </div>
      </Layout>
    );
  }

  // ── Page ───────────────────────────────────────────────────────────────────

  return (
    <Layout>
      {/* SEO meta via document.title (Vite SPA — injected directly) */}
      {typeof document !== "undefined" &&
        (() => {
          document.title = `${instrument.name} Online | Helium Dock`;
          // Set meta description
          let metaEl = document.querySelector<HTMLMetaElement>(
            'meta[name="description"]',
          );
          if (!metaEl) {
            metaEl = document.createElement("meta");
            metaEl.name = "description";
            document.head.appendChild(metaEl);
          }
          metaEl.content = `Play ${instrument.name} online for free at Helium Dock. ${instrument.description} No download needed — works in your browser.`;
          return null;
        })()}

      {/* JSON-LD breadcrumb — injected imperatively to avoid lint rule */}
      {breadcrumbJsonLd &&
        (() => {
          if (typeof document !== "undefined") {
            const existing = document.getElementById("breadcrumb-jsonld");
            if (!existing) {
              const s = document.createElement("script");
              s.id = "breadcrumb-jsonld";
              s.type = "application/ld+json";
              s.textContent = breadcrumbJsonLd;
              document.head.appendChild(s);
            }
          }
          return null;
        })()}

      {/* Landscape overlay removed — bottom rotate pill handles it */}

      <div className="min-h-screen bg-background" data-ocid="instrument.page">
        {/* ── Breadcrumb + header ── */}
        <div className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-4 space-y-3">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <Link
                to="/"
                className="hover:text-foreground transition-colors-fast"
                data-ocid="instrument.breadcrumb.home"
              >
                Home
              </Link>
              <span>/</span>
              <Link
                to="/instruments"
                className="hover:text-foreground transition-colors-fast"
                data-ocid="instrument.breadcrumb.instruments"
              >
                Instruments
              </Link>
              <span>/</span>
              <span className="text-foreground font-medium">
                {instrument.name}
              </span>
            </nav>

            {/* Instrument identity */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <Link
                  to="/instruments"
                  className="text-muted-foreground hover:text-foreground transition-colors-fast flex-shrink-0"
                  aria-label="Back to instruments"
                  data-ocid="instrument.back.link"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <span
                  className="text-3xl leading-none"
                  role="img"
                  aria-label={instrument.name}
                >
                  {instrument.emoji}
                </span>
                <div>
                  <h1 className="font-display font-bold text-xl text-foreground leading-tight">
                    {instrument.name}
                  </h1>
                  <p className="text-xs text-muted-foreground mt-0.5 max-w-md leading-relaxed hidden sm:block">
                    {instrument.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className={`text-xs capitalize ${CATEGORY_COLORS[instrument.category] ?? ""}`}
                >
                  {instrument.category}
                </Badge>
                <ReverbControl />
              </div>
            </div>

            {/* Mobile description */}
            <p className="text-sm text-muted-foreground leading-relaxed sm:hidden">
              {instrument.description}
            </p>
          </div>
        </div>

        {/* ── Player section ── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-background py-6 px-4"
          data-ocid="instrument.player.section"
        >
          <div className="container mx-auto max-w-5xl">
            <PlayerComponent />

            {/* Landscape rotate hint — portrait mobile only */}
            {isPortraitMobile && (
              <div className="flex justify-center mt-5">
                <button
                  type="button"
                  onClick={handleRotateClick}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/70 border border-border text-muted-foreground text-xs font-medium hover:bg-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  data-ocid="instrument.rotate.button"
                  aria-label="Rotate device to landscape for best experience"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Rotate for best experience
                </button>
              </div>
            )}
          </div>
        </motion.section>

        <Separator />

        {/* ── Demo sequence ── */}
        <section
          className="bg-muted/30 py-6 px-4"
          data-ocid="instrument.demo.section"
        >
          <div className="container mx-auto max-w-5xl">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Music2 className="w-4 h-4 text-accent" />
                <h2 className="font-display font-semibold text-base text-foreground">
                  Demo Sequence
                </h2>
              </div>
              {demoSequence.length > 0 && (
                <DemoPlayer
                  sequence={demoSequence}
                  label="Play Demo"
                  data-ocid="instrument.demo.player"
                />
              )}
            </div>
            {demoSequence.length === 0 && (
              <p className="text-sm text-muted-foreground mt-2">
                No demo available for this instrument yet.
              </p>
            )}
          </div>
        </section>

        <Separator />

        {/* ── Tips section ── */}
        {tips.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-background py-8 px-4"
            data-ocid="instrument.tips.section"
          >
            <div className="container mx-auto max-w-5xl">
              <Card className="card-elevated">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base font-display">
                    <Lightbulb className="w-4 h-4 text-accent" />
                    Playing Tips — {instrument.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3" data-ocid="instrument.tips.list">
                    {tips.map((tip, i) => (
                      <motion.li
                        key={tip.slice(0, 40)}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.3 }}
                        className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                        data-ocid={`instrument.tip.item.${i + 1}`}
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-accent/15 text-accent flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {i + 1}
                        </span>
                        {tip}
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </motion.section>
        )}

        {/* ── Related instruments ── */}
        <section
          className="bg-muted/30 py-10 px-4 border-t border-border"
          data-ocid="instrument.related.section"
        >
          <div className="container mx-auto max-w-5xl">
            <h2 className="font-display font-semibold text-lg text-foreground mb-5">
              Explore Other Instruments
            </h2>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              data-ocid="instrument.related.list"
            >
              {relatedInstruments.map((rel, i) => (
                <motion.div
                  key={rel.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.35 }}
                >
                  <InstrumentCard instrument={rel} index={i} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
