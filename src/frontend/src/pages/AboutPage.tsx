import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  BookOpen,
  Globe,
  Heart,
  Lightbulb,
  Music,
  Shield,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Layout } from "../components/Layout";

/* ─── Data ─────────────────────────────────────────────────────────────────── */

const VALUES = [
  {
    icon: Globe,
    title: "Accessibility",
    desc: "We believe great music education should not depend on geography, income, or proximity to a guru. Helium Dock puts professional-grade instruments and lessons in every pocket.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Heart,
    title: "Authenticity",
    desc: "Every raga, every taal, every chord voicing is rooted in its living tradition. We consult practicing musicians to ensure our tools honor the art they represent.",
    color: "bg-accent/15 text-accent-foreground",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Music is never a solo journey. We build features that connect students, encourage peer practice, and celebrate progress at every level.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "From Web Audio API synthesis to AI-assisted raga feedback, we continuously explore technology that amplifies human musical potential rather than replacing it.",
    color: "bg-accent/15 text-accent-foreground",
  },
];

const TEAM = [
  {
    name: "Ananya Iyer",
    role: "Founder & Music Director",
    initials: "AI",
    gradientClass: "gradient-primary-bg",
    bio: "Classical vocalist with 20+ years of Hindustani training. Former faculty at Gandharva Mahavidyalaya, New Delhi. Ananya founded Helium Dock after realizing her students in rural regions had no access to quality practice tools.",
    credentials: ["Sangeet Visharad", "15 yrs teaching", "1,200+ students"],
  },
  {
    name: "Arjun Mehta",
    role: "Lead Engineer & Audio Architect",
    initials: "AM",
    gradientClass: "gradient-accent-bg",
    bio: "Web Audio API specialist and open-source contributor. Built audio engines for three major music EdTech platforms. Obsessed with sub-50ms latency and polyphonic synthesis using Tone.js.",
    credentials: [
      "MS Computer Science",
      "Web Audio API expert",
      "8 yrs audio dev",
    ],
  },
  {
    name: "Ravi Shankar Das",
    role: "Music Education Lead",
    initials: "RD",
    gradientClass: "gradient-primary-bg",
    bio: "15 years teaching tabla and music theory. A disciple from the Pandit Kishan Maharaj school of tabla, Ravi designs Helium Dock's progressive curriculum from beginner alankars to advanced raga improvisation.",
    credentials: [
      "Disciple of PKM school",
      "200+ published lessons",
      "Tabla expert",
    ],
  },
];

const TRUST_SIGNALS = [
  {
    icon: BookOpen,
    label: "200+ Structured Lessons",
    sub: "Beginner to Advanced",
  },
  { icon: Music, label: "9 Live Instruments", sub: "Real Tone.js Synthesis" },
  { icon: Users, label: "50,000+ Learners", sub: "Across 40+ Countries" },
  {
    icon: Award,
    label: "Expert-Reviewed Content",
    sub: "By Practicing Musicians",
  },
  { icon: Shield, label: "Ad-Free Platform", sub: "Learner-First Experience" },
  { icon: Globe, label: "Indian & World Music", sub: "Equal Depth Coverage" },
];

/* ─── Component ─────────────────────────────────────────────────────────────── */

export function AboutPage() {
  return (
    <Layout>
      {/* SEO meta via side-effect on document */}
      <MetaTags />

      {/* JSON-LD injected via useEffect in MetaTags */}

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        data-ocid="about.hero.section"
        className="bg-muted/30 border-b border-border py-20"
      >
        <div className="container mx-auto px-4 text-center space-y-5 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium"
          >
            <Music className="w-4 h-4" />
            About Helium Dock
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl text-foreground leading-tight"
          >
            Music education that{" "}
            <span className="text-gradient-accent">belongs to everyone</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            Helium Dock is an all-in-one online music lab where anyone —
            anywhere — can play authentic instruments, follow structured
            lessons, and practice daily with real-time audio synthesis.
          </motion.p>

          {/* Breadcrumb nav */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-sm text-muted-foreground pt-2"
          >
            <a
              href="/"
              className="hover:text-foreground transition-colors-fast"
            >
              Home
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">About</span>
          </nav>
        </div>
      </section>

      {/* ── Our Mission ───────────────────────────────────────── */}
      <section
        data-ocid="about.mission.section"
        className="py-20 bg-background"
      >
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-5"
            >
              <Badge
                variant="outline"
                className="text-primary border-primary/30"
              >
                Our Mission
              </Badge>
              <h2 className="font-display font-bold text-3xl text-foreground">
                Making music accessible through technology
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The world's richest musical traditions — from the intricate
                ragas of Hindustani classical music to the rhythmic depth of
                tabla and the harmonic richness of Western harmony — have
                historically been locked behind geography and privilege. A
                student in a small town should have the same access to a
                well-tuned tanpura and a knowledgeable teacher as one in Mumbai
                or New York.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Helium Dock was built to close that gap. Using real-time
                synthesis powered by the Web Audio API and Tone.js, we recreate
                the acoustic character of classical instruments so students can
                practice anywhere — on a phone, a tablet, or a laptop — without
                compromise.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our curriculum spans the full arc of musical learning: from a
                beginner's first Sa-Re-Ga to advanced raga improvisation and
                rhythmic composition. Every lesson is designed by practicing
                musicians, rooted in authentic tradition, and structured for
                self-paced mastery.
              </p>
            </motion.div>

            {/* Stat cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "9", label: "Live Instruments" },
                { value: "200+", label: "Lessons" },
                { value: "50K+", label: "Learners" },
                { value: "40+", label: "Countries" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card className="card-elevated text-center">
                    <CardContent className="p-6">
                      <p className="font-display font-bold text-3xl text-gradient-primary">
                        {stat.value}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {stat.label}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Story ─────────────────────────────────────────── */}
      <section
        data-ocid="about.story.section"
        className="py-20 bg-muted/30 border-y border-border"
      >
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              Our Story
            </Badge>
            <h2 className="font-display font-bold text-3xl text-foreground mb-6">
              How Helium Dock came to be
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-5 text-left"
          >
            <p className="text-muted-foreground leading-relaxed">
              It started with a single frustrated student. In 2019, Ananya Iyer
              was teaching Hindustani vocals remotely to students scattered
              across three continents. Each lesson required a stable tanpura
              drone, a reference keyboard, and a patient hand-annotated
              sur-chart — none of which her students could easily access between
              sessions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              She partnered with Arjun Mehta, who was already experimenting with
              browser-based audio synthesis, and together they built the first
              prototype: a playable harmonium with a built-in tanpura drone.
              They shared it in a WhatsApp group of 40 students. Within a week
              it had been forwarded to 4,000 people.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              That organic response confirmed what they suspected — there was a
              massive unmet need for quality, accessible, browser-based music
              tools. Ravi Shankar Das joined to build the curriculum layer, and
              Helium Dock officially launched in 2021 as a full multi-instrument
              music learning platform. Today it serves learners in over 40
              countries, with instruments ranging from the harmonium and tabla
              to the electric guitar and synthesizer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────── */}
      <section data-ocid="about.values.section" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              What We Stand For
            </Badge>
            <h2 className="font-display font-bold text-3xl text-foreground">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                data-ocid={`about.value.item.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="card-elevated h-full hover:shadow-lg transition-smooth">
                  <CardContent className="p-6 space-y-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${v.color}`}
                    >
                      <v.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground">
                      {v.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {v.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────────── */}
      <section
        data-ocid="about.team.section"
        className="py-20 bg-muted/30 border-y border-border"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              The People Behind the Platform
            </Badge>
            <h2 className="font-display font-bold text-3xl text-foreground">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Musicians, engineers, and educators united by a single belief:
              that music learning should be joyful, authentic, and available to
              all.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                data-ocid={`about.team.item.${i + 1}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <Card className="card-elevated h-full hover:shadow-lg transition-smooth">
                  <CardContent className="p-6 space-y-4">
                    {/* Avatar */}
                    <div className="flex items-center gap-4">
                      <div
                        aria-label={`${member.name} avatar`}
                        className={`w-14 h-14 rounded-full ${member.gradientClass} flex items-center justify-center text-primary-foreground font-display font-bold text-xl shrink-0`}
                      >
                        {member.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-foreground truncate">
                          {member.name}
                        </h3>
                        <p className="text-xs text-primary font-medium truncate">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.bio}
                    </p>

                    <Separator />

                    {/* Credentials */}
                    <div className="flex flex-wrap gap-2">
                      {member.credentials.map((c) => (
                        <Badge
                          key={c}
                          variant="secondary"
                          className="text-xs font-normal"
                        >
                          {c}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── E-E-A-T Trust Signals ─────────────────────────────── */}
      <section data-ocid="about.trust.section" className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              Why Trust Helium Dock
            </Badge>
            <h2 className="font-display font-bold text-3xl text-foreground">
              Expertise You Can Rely On
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              Every feature, lesson, and instrument on Helium Dock is built with
              input from professional musicians and educators. Our content
              follows E-E-A-T (Experience, Expertise, Authoritativeness,
              Trustworthiness) principles recommended by music education bodies.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {TRUST_SIGNALS.map((sig, i) => (
              <motion.div
                key={sig.label}
                data-ocid={`about.trust.item.${i + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Card className="card-elevated">
                  <CardContent className="p-5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <sig.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-sm text-foreground leading-tight">
                        {sig.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {sig.sub}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Editorial standard note */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 p-6 rounded-2xl bg-muted/40 border border-border text-center"
          >
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              <span className="font-semibold text-foreground">
                Editorial standard:
              </span>{" "}
              All lesson content on Helium Dock is authored or reviewed by
              credentialed musicians before publication. Instrument simulations
              are validated for tonal accuracy by professional performers. We do
              not publish AI-generated music content without expert review.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

/* ── SEO meta side-effect component ─────────────────────────────────────────── */
function MetaTags() {
  const title = "About Helium Dock | Online Music Learning Platform";
  const description =
    "Learn about Helium Dock — our mission to make Indian and world music accessible online, our founding story, team of expert musicians, and the values that drive every lesson and instrument.";
  const url = "https://www.heliumdock.com/about";

  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", url, "property");
    setMeta("og:type", "website", "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setCanonical(url);
    injectJsonLd("breadcrumb-schema", {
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
          name: "About",
          item: "https://www.heliumdock.com/about",
        },
      ],
    });
  }, []);

  return null;
}

function setMeta(
  nameOrProp: string,
  content: string,
  attr: "name" | "property" = "name",
) {
  let el = document.querySelector<HTMLMetaElement>(
    `meta[${attr}="${nameOrProp}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, nameOrProp);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(href: string) {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

function injectJsonLd(id: string, data: object) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}
