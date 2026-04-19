import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Lightbulb,
  Music2,
  Play,
  Square,
  Star,
  Timer,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { INSTRUMENTS } from "../data/instruments";
import {
  useListPracticeSessions,
  useSavePracticeSession,
} from "../hooks/useQueries";
import { getSEOMeta } from "../lib/seo";

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------
const seo = getSEOMeta(
  "Daily Practice",
  "Track your riyaz (practice) sessions, build streaks, and grow as a musician with Helium Dock's daily practice tracker.",
  "/practice",
);

// ---------------------------------------------------------------------------
// Demo data (shown when backend has no sessions yet)
// ---------------------------------------------------------------------------
// Demo sessions omit userId since we only read instrument/duration/date in the UI
const DEMO_SESSIONS = [
  {
    instrument: "harmonium",
    duration: BigInt(1800),
    date: BigInt(Date.now() - 86400000),
  },
  {
    instrument: "tabla",
    duration: BigInt(900),
    date: BigInt(Date.now() - 172800000),
  },
  {
    instrument: "piano",
    duration: BigInt(2400),
    date: BigInt(Date.now() - 259200000),
  },
  {
    instrument: "harmonium",
    duration: BigInt(1200),
    date: BigInt(Date.now() - 345600000),
  },
  {
    instrument: "tanpura",
    duration: BigInt(600),
    date: BigInt(Date.now() - 432000000),
  },
  {
    instrument: "tabla",
    duration: BigInt(1500),
    date: BigInt(Date.now() - 518400000),
  },
  {
    instrument: "piano",
    duration: BigInt(3000),
    date: BigInt(Date.now() - 604800000),
  },
] satisfies SessionLike[];

// ---------------------------------------------------------------------------
// Practice tips
// ---------------------------------------------------------------------------
const PRACTICE_TIPS = [
  {
    icon: "🎯",
    title: "Set a clear intention",
    tip: "Before each session, choose one specific aspect to focus on — a raga, a tala, or a challenging passage.",
  },
  {
    icon: "🐢",
    title: "Start slow, go deep",
    tip: "Practice difficult phrases at half tempo until muscle memory solidifies. Speed comes naturally after accuracy.",
  },
  {
    icon: "🧘",
    title: "Warm up your ears",
    tip: "Spend the first 5 minutes listening to a recording of the piece you're learning. Internalize before playing.",
  },
  {
    icon: "📓",
    title: "Keep a practice journal",
    tip: "Log what went well and what needs work. Reviewing past notes reveals hidden patterns in your progress.",
  },
  {
    icon: "🔁",
    title: "Embrace repetition",
    tip: "The masters say: repeat each phrase 21 times. Riyaz is not practice — it is transformation.",
  },
];

// ---------------------------------------------------------------------------
// Featured instruments for quick access
// ---------------------------------------------------------------------------
const FEATURED_INSTRUMENTS = ["piano", "harmonium", "tabla"];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem > 0 ? `${h}h ${rem}m` : `${h}h`;
}

function getInstrumentLabel(id: string): string {
  return INSTRUMENTS.find((i) => i.id === id)?.name ?? id;
}

function getInstrumentEmoji(id: string): string {
  return INSTRUMENTS.find((i) => i.id === id)?.emoji ?? "🎵";
}

function formatDate(ms: number): string {
  return new Date(ms).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ---------------------------------------------------------------------------
// Stats computation
// ---------------------------------------------------------------------------
interface SessionLike {
  instrument: string;
  duration: bigint | number;
  date: bigint | number;
}

interface PracticeStats {
  weeklyMinutes: number;
  favoriteInstrument: string;
  streak: number;
  totalSessions: number;
}

function computeStats(sessions: SessionLike[]): PracticeStats {
  if (sessions.length === 0) {
    return {
      weeklyMinutes: 0,
      favoriteInstrument: "—",
      streak: 0,
      totalSessions: 0,
    };
  }

  const now = Date.now();
  const oneWeekAgo = now - 7 * 86400000;

  // Weekly minutes
  const weeklySeconds = sessions
    .filter((s) => Number(s.date) > oneWeekAgo)
    .reduce((acc, s) => acc + Number(s.duration), 0);

  // Favorite instrument
  const counts: Record<string, number> = {};
  for (const s of sessions) {
    counts[s.instrument] = (counts[s.instrument] ?? 0) + 1;
  }
  const favorite =
    Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

  // Streak — count consecutive days ending today
  const daySet = new Set(
    sessions.map((s) => {
      const d = new Date(Number(s.date));
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    }),
  );
  let streak = 0;
  const check = new Date();
  while (true) {
    const key = `${check.getFullYear()}-${check.getMonth()}-${check.getDate()}`;
    if (!daySet.has(key)) break;
    streak++;
    check.setDate(check.getDate() - 1);
  }

  return {
    weeklyMinutes: Math.round(weeklySeconds / 60),
    favoriteInstrument: favorite,
    streak,
    totalSessions: sessions.length,
  };
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <Card className="card-elevated h-full">
        <CardContent className="p-5 flex gap-4 items-start">
          <div className={`p-2.5 rounded-lg shrink-0 ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground mb-1 font-medium">
              {label}
            </p>
            <p className="font-display font-bold text-2xl text-foreground leading-none">
              {value}
            </p>
            {sub && (
              <p className="text-xs text-muted-foreground mt-1 truncate">
                {sub}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function TimerRing({
  elapsed,
  isRunning,
}: { elapsed: number; isRunning: boolean }) {
  const CIRCUMFERENCE = 2 * Math.PI * 72;
  // ring fills over 30 minutes max
  const progress = Math.min(elapsed / 1800, 1);
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg
        className="w-full h-full -rotate-90"
        viewBox="0 0 160 160"
        aria-label="Practice timer ring"
        role="img"
      >
        {/* track */}
        <circle
          cx="80"
          cy="80"
          r="72"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-muted/60"
        />
        {/* progress arc */}
        <circle
          cx="80"
          cy="80"
          r="72"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className="text-primary transition-all duration-1000 ease-linear"
        />
      </svg>
      {/* center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-bold text-4xl text-foreground tabular-nums leading-none">
          {formatTime(elapsed)}
        </span>
        <span className="text-xs text-muted-foreground mt-1 font-medium">
          {isRunning ? "practicing…" : "ready"}
        </span>
      </div>
      {isRunning && (
        <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------
export function PracticePage() {
  const [selectedInstrument, setSelectedInstrument] = useState("harmonium");
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { data: backendSessions = [] } = useListPracticeSessions();
  const saveMutation = useSavePracticeSession();

  // Use demo data when backend has no sessions
  const sessions: SessionLike[] =
    backendSessions.length > 0 ? backendSessions : DEMO_SESSIONS;
  const isUsingDemo = backendSessions.length === 0;

  const stats = computeStats(sessions);

  // Cleanup interval on unmount + inject JSON-LD + set SEO meta
  useEffect(() => {
    // SEO: title + meta description
    document.title = seo.title;
    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (metaDesc) metaDesc.content = seo.description;
    const ogTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    if (ogTitle) ogTitle.content = seo.title;
    const ogDesc = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    if (ogDesc) ogDesc.content = seo.description;
    const ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    );
    if (ogUrl) ogUrl.content = seo.url;

    // JSON-LD breadcrumb
    const BREADCRUMB_JSON = JSON.stringify({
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
          name: "Practice",
          item: "https://www.heliumdock.com/practice",
        },
      ],
    });
    let script = document.querySelector<HTMLScriptElement>(
      'script[data-id="practice-ld"]',
    );
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-id", "practice-ld");
      document.head.appendChild(script);
    }
    script.textContent = BREADCRUMB_JSON;
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startTimer = () => {
    setIsRunning(true);
    setElapsed(0);
    intervalRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
  };

  const stopTimer = async () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    const finalElapsed = elapsed;
    setElapsed(0);
    if (finalElapsed > 0) {
      try {
        await saveMutation.mutateAsync({
          instrument: selectedInstrument,
          duration: BigInt(finalElapsed),
        });
        toast.success(
          `🎉 Practice saved! ${formatTime(finalElapsed)} of ${getInstrumentLabel(selectedInstrument)}`,
          { duration: 5000 },
        );
      } catch {
        toast.error("Failed to save session — check your connection.", {
          duration: 4000,
        });
      }
    }
  };

  const featuredInstruments = INSTRUMENTS.filter((i) =>
    FEATURED_INSTRUMENTS.includes(i.id),
  );

  return (
    <Layout>
      {/* ── Page hero ── */}
      <section className="bg-card border-b border-border py-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link
              to="/"
              className="hover:text-foreground transition-colors-fast"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium">Practice</span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground leading-tight">
              Daily <span className="text-gradient-primary">Practice</span>
            </h1>
            <p className="text-muted-foreground mt-2 text-lg max-w-xl">
              Track your <em>riyaz</em> (practice) sessions, build consistency,
              and watch your skills grow.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-10 space-y-12">
        {/* ── Stats row ── */}
        <section data-ocid="practice.stats.section">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              icon={Clock}
              label="This week"
              value={`${stats.weeklyMinutes}m`}
              sub="total practice time"
              color="bg-primary/10 text-primary"
              delay={0}
            />
            <StatCard
              icon={Star}
              label="Favourite"
              value={getInstrumentEmoji(stats.favoriteInstrument)}
              sub={getInstrumentLabel(stats.favoriteInstrument)}
              color="bg-accent/10 text-accent"
              delay={0.05}
            />
            <StatCard
              icon={Flame}
              label="Streak"
              value={`${stats.streak}d`}
              sub="days in a row"
              color="bg-chart-2/10 text-chart-2"
              delay={0.1}
            />
            <StatCard
              icon={Trophy}
              label="Total sessions"
              value={String(stats.totalSessions)}
              sub={isUsingDemo ? "demo data" : "all time"}
              color="bg-chart-4/10 text-chart-4"
              delay={0.15}
            />
          </div>
        </section>

        {/* ── Timer + History ── */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Timer card — 2 cols */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card
                className="card-elevated h-full"
                data-ocid="practice.timer.card"
              >
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base font-semibold">
                    <Timer className="w-4 h-4 text-primary" />
                    Practice Timer
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-6">
                  <TimerRing elapsed={elapsed} isRunning={isRunning} />

                  <div className="w-full space-y-2">
                    <label
                      htmlFor="practice-instrument"
                      className="text-xs text-muted-foreground font-medium block"
                    >
                      What are you practicing?
                    </label>
                    <Select
                      value={selectedInstrument}
                      onValueChange={setSelectedInstrument}
                      disabled={isRunning}
                    >
                      <SelectTrigger
                        id="practice-instrument"
                        data-ocid="practice.instrument.select"
                        className="w-full"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {INSTRUMENTS.map((inst) => (
                          <SelectItem key={inst.id} value={inst.id}>
                            {inst.emoji} {inst.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {isRunning ? (
                    <Button
                      size="lg"
                      variant="destructive"
                      className="w-full gap-2"
                      onClick={stopTimer}
                      data-ocid="practice.stop.button"
                    >
                      <Square className="w-4 h-4 fill-current" />
                      Stop &amp; Save Session
                    </Button>
                  ) : (
                    <Button
                      size="lg"
                      className="w-full gap-2 gradient-primary-bg text-primary-foreground hover:opacity-90 transition-smooth"
                      onClick={startTimer}
                      data-ocid="practice.start.button"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      Start Practice
                    </Button>
                  )}

                  {isRunning && (
                    <p className="text-xs text-muted-foreground text-center animate-pulse">
                      Keep going — every minute counts.
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Session history — 3 cols */}
            <motion.div
              className="lg:col-span-3 flex flex-col gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-semibold text-lg text-foreground flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  Practice History
                </h2>
                {isUsingDemo && (
                  <Badge variant="secondary" className="text-xs">
                    demo data
                  </Badge>
                )}
              </div>

              <div
                className="space-y-2 max-h-[440px] overflow-y-auto pr-1"
                data-ocid="practice.sessions.list"
              >
                {sessions.length === 0 ? (
                  <Card
                    className="card-elevated"
                    data-ocid="practice.sessions.empty_state"
                  >
                    <CardContent className="p-10 text-center space-y-3">
                      <Music2 className="w-10 h-10 text-muted-foreground mx-auto" />
                      <p className="font-medium text-foreground">
                        No sessions yet
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Hit "Start Practice" to begin your first riyaz session.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  sessions.slice(0, 12).map((session, i) => (
                    <motion.div
                      key={`${session.instrument}-${Number(session.date)}-${i}`}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Card
                        className="card-elevated"
                        data-ocid={`practice.session.item.${i + 1}`}
                      >
                        <CardContent className="p-3.5 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-base shrink-0">
                            {getInstrumentEmoji(session.instrument)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm text-foreground truncate">
                              {getInstrumentLabel(session.instrument)}
                            </p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                              <CalendarDays className="w-3 h-3" />
                              {formatDate(Number(session.date))}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                            <span className="text-sm font-medium text-foreground tabular-nums">
                              {formatDuration(Number(session.duration))}
                            </span>
                            <CheckCircle2 className="w-4 h-4 text-chart-4 ml-1" />
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </section>

        <Separator className="opacity-50" />

        {/* ── Quick instrument access ── */}
        <section data-ocid="practice.instruments.section">
          <h2 className="font-display font-semibold text-xl text-foreground mb-5 flex items-center gap-2">
            <Music2 className="w-5 h-5 text-primary" />
            Jump Right In
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {featuredInstruments.map((inst, i) => (
              <motion.div
                key={inst.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to="/instruments/$id" params={{ id: inst.id }}>
                  <Card
                    className="card-elevated group cursor-pointer hover:border-primary/40 transition-smooth"
                    data-ocid={`practice.instrument.card.${i + 1}`}
                  >
                    <CardContent className="p-5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center text-2xl transition-smooth shrink-0">
                        {inst.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground group-hover:text-primary transition-colors-fast">
                          {inst.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                          {inst.category}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-smooth shrink-0" />
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <Separator className="opacity-50" />

        {/* ── Practice tips ── */}
        <section data-ocid="practice.tips.section">
          <h2 className="font-display font-semibold text-xl text-foreground mb-5 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-accent" />
            Daily Practice Tips
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRACTICE_TIPS.map((tip, i) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card
                  className="card-elevated h-full"
                  data-ocid={`practice.tip.item.${i + 1}`}
                >
                  <CardContent className="p-5 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl leading-none">{tip.icon}</span>
                      <p className="font-semibold text-sm text-foreground">
                        {tip.title}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {tip.tip}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
