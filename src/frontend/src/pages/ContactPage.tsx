import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Clock,
  Globe2,
  Instagram,
  Mail,
  MessageSquare,
  Send,
  Twitter,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useSubmitContact } from "../hooks/useQueries";

const SUBJECTS = [
  "General",
  "Lessons",
  "Technical",
  "Feedback",
  "Other",
] as const;
type Subject = (typeof SUBJECTS)[number];

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@heliumdock.com",
    sub: "We reply within 24 hours",
    href: "mailto:hello@heliumdock.com",
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "Mon – Fri, 9AM – 6PM IST",
    sub: "Indian Standard Time (UTC+5:30)",
    href: null,
  },
  {
    icon: Globe2,
    label: "Platform",
    value: "Online — Serving Globally",
    sub: "Students from 40+ countries",
    href: null,
  },
];

const SOCIAL = [
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://youtube.com/@heliumdock",
    color: "text-red-500 dark:text-red-400",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/heliumdock",
    color: "text-pink-500 dark:text-pink-400",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    href: "https://x.com/heliumdock",
    color: "text-foreground",
  },
];

const FAQS = [
  {
    q: "How do I start learning on Helium Dock?",
    a: "Simply visit our Instruments page and pick any instrument — Harmonium, Piano, Tabla, or more. Each instrument has interactive keys or pads you can play right in your browser. Head to Lessons for structured beginner-to-advanced curricula.",
  },
  {
    q: "What instruments are available?",
    a: "Helium Dock currently offers Harmonium, Tabla, Tanpura, Piano, Drum Pad, Guitar, Synth, a Voice Trainer, and a Raga Trainer — nine instruments in total, with more being added regularly.",
  },
  {
    q: "Is Helium Dock free to use?",
    a: "Core instruments, interactive tools, and the beginner lesson library are completely free. Advanced lesson content and personalized riyaz plans may require a subscription in the future — but we'll always keep a generous free tier.",
  },
  {
    q: "Do I need any musical experience to get started?",
    a: "No prior experience is needed. Our lesson curriculum starts from absolute basics — notes, sargam, rhythm patterns — and progresses gradually through alankars, ragas, and improvisation at your own pace.",
  },
  {
    q: "Can I use Helium Dock on mobile or tablet?",
    a: "Yes! Helium Dock is built mobile-first with touch-optimized instrument pads and keys. For a better experience with keyboard instruments, we recommend using landscape orientation — the platform will prompt you automatically.",
  },
];

const BREADCRUMB_SCHEMA = {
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
      name: "Contact",
      item: "https://www.heliumdock.com/contact",
    },
  ],
};

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="border border-border rounded-xl overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-card hover:bg-muted/50 transition-colors-fast"
        aria-expanded={open}
        data-ocid={`contact.faq.item.${index + 1}`}
      >
        <span className="font-display font-medium text-foreground pr-4">
          {q}
        </span>
        <span
          className={`shrink-0 w-5 h-5 rounded-full border border-primary flex items-center justify-center transition-transform duration-200 ${open ? "rotate-45" : ""}`}
          aria-hidden
        >
          <span className="text-primary text-lg leading-none">+</span>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-4 pt-1 text-muted-foreground leading-relaxed text-sm">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General" as Subject,
    message: "",
  });
  const [emailError, setEmailError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const submitMutation = useSubmitContact();

  // Inject JSON-LD breadcrumb schema imperatively (React JSX escapes script children)
  useEffect(() => {
    let script = document.querySelector<HTMLScriptElement>(
      'script[data-id="contact-ld"]',
    );
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-id", "contact-ld");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(BREADCRUMB_SCHEMA);
    return () => {
      script?.remove();
    };
  }, []);

  const validateEmail = (val: string) => {
    if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message || emailError) return;
    const fullMessage = `[Subject: ${form.subject}]\n\n${form.message}`;
    try {
      await submitMutation.mutateAsync({
        name: form.name,
        email: form.email,
        message: fullMessage,
      });
      setSubmitted(true);
      toast.success("Message sent! We'll get back to you within 24 hours.");
    } catch {
      toast.error("Failed to send. Please try again.");
    }
  };

  return (
    <Layout>
      {/* Hero banner */}
      <section className="bg-card border-b border-border py-14 md:py-20">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <Badge
              variant="secondary"
              className="font-mono text-xs uppercase tracking-widest"
            >
              Contact Us
            </Badge>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground">
              Get in <span className="text-gradient-primary">Touch</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Whether you have questions about music lessons, need technical
              help, or just want to share your progress — our team is here for
              you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-background py-14">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Contact info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
            {CONTACT_CARDS.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="card-elevated h-full text-center">
                  <CardContent className="pt-8 pb-6 flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full gradient-primary-bg flex items-center justify-center shrink-0">
                      <card.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <p className="font-display font-semibold text-foreground">
                      {card.label}
                    </p>
                    {card.href ? (
                      <a
                        href={card.href}
                        className="text-primary hover:underline font-medium text-sm break-all"
                      >
                        {card.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium text-sm">
                        {card.value}
                      </p>
                    )}
                    <p className="text-muted-foreground text-xs">{card.sub}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Two-column: form + sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="card-elevated">
                <CardHeader className="pb-2">
                  <CardTitle className="font-display flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-4 py-10"
                        data-ocid="contact.success_state"
                      >
                        <div className="w-16 h-16 rounded-full bg-chart-4/10 flex items-center justify-center mx-auto">
                          <CheckCircle2 className="w-8 h-8 text-chart-4" />
                        </div>
                        <h2 className="font-display font-semibold text-xl text-foreground">
                          Message Sent!
                        </h2>
                        <p className="text-muted-foreground max-w-xs mx-auto">
                          Thank you for reaching out. We'll reply to{" "}
                          <span className="text-foreground font-medium">
                            {form.email}
                          </span>{" "}
                          within 24 hours.
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setSubmitted(false);
                            setForm({
                              name: "",
                              email: "",
                              subject: "General",
                              message: "",
                            });
                          }}
                          data-ocid="contact.send_another_button"
                        >
                          Send Another Message
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onSubmit={handleSubmit}
                        className="space-y-5 pt-2"
                        noValidate
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <Label htmlFor="contact-name">
                              Name <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="contact-name"
                              placeholder="Your full name"
                              value={form.name}
                              onChange={(e) =>
                                setForm((f) => ({ ...f, name: e.target.value }))
                              }
                              required
                              data-ocid="contact.name.input"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="contact-email">
                              Email <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="contact-email"
                              type="email"
                              placeholder="you@example.com"
                              value={form.email}
                              onChange={(e) => {
                                setForm((f) => ({
                                  ...f,
                                  email: e.target.value,
                                }));
                                if (emailError) validateEmail(e.target.value);
                              }}
                              onBlur={(e) => validateEmail(e.target.value)}
                              required
                              data-ocid="contact.email.input"
                            />
                            {emailError && (
                              <p
                                className="text-destructive text-xs"
                                data-ocid="contact.email.field_error"
                              >
                                {emailError}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-subject">Subject</Label>
                          <Select
                            value={form.subject}
                            onValueChange={(val) =>
                              setForm((f) => ({
                                ...f,
                                subject: val as Subject,
                              }))
                            }
                          >
                            <SelectTrigger
                              id="contact-subject"
                              data-ocid="contact.subject.select"
                            >
                              <SelectValue placeholder="Select a subject" />
                            </SelectTrigger>
                            <SelectContent>
                              {SUBJECTS.map((s) => (
                                <SelectItem key={s} value={s}>
                                  {s}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-message">
                            Message <span className="text-destructive">*</span>
                          </Label>
                          <Textarea
                            id="contact-message"
                            placeholder="Tell us how we can help you…"
                            rows={6}
                            value={form.message}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                message: e.target.value,
                              }))
                            }
                            required
                            data-ocid="contact.message.textarea"
                          />
                        </div>

                        {submitMutation.isError && (
                          <p
                            className="text-destructive text-sm bg-destructive/10 px-3 py-2 rounded-md"
                            data-ocid="contact.error_state"
                          >
                            Something went wrong. Please try again.
                          </p>
                        )}

                        <Button
                          type="submit"
                          className="w-full gradient-primary-bg text-primary-foreground hover:opacity-90 transition-smooth"
                          disabled={
                            submitMutation.isPending ||
                            !form.name ||
                            !form.email ||
                            !form.message ||
                            !!emailError
                          }
                          data-ocid="contact.submit_button"
                        >
                          {submitMutation.isPending ? (
                            <span
                              className="flex items-center gap-2"
                              data-ocid="contact.loading_state"
                            >
                              <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                              Sending…
                            </span>
                          ) : (
                            <span className="flex items-center gap-2">
                              <Send className="w-4 h-4" />
                              Send Message
                            </span>
                          )}
                        </Button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="lg:col-span-2 flex flex-col gap-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {/* Social */}
              <Card className="card-elevated">
                <CardHeader className="pb-2">
                  <CardTitle className="font-display text-base">
                    Follow Us
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 flex flex-col gap-3">
                  {SOCIAL.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors-fast group"
                      data-ocid={`contact.social.${s.label.toLowerCase().replace(/[^a-z0-9]/g, "_")}.link`}
                    >
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                      <span className="font-medium text-foreground text-sm group-hover:text-primary transition-colors-fast">
                        {s.label}
                      </span>
                    </a>
                  ))}
                </CardContent>
              </Card>

              {/* Quick tips */}
              <Card className="bg-muted/30 border-border">
                <CardContent className="pt-6 pb-5 space-y-3">
                  <p className="font-display font-semibold text-sm text-foreground">
                    Before you write…
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {[
                      "Check our FAQ below for quick answers",
                      "Lessons questions go to the Lessons subject",
                      "For bugs, choose Technical and describe steps to reproduce",
                    ].map((tip) => (
                      <li key={tip} className="flex gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ section */}
      <section className="bg-muted/30 border-t border-border py-14">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 space-y-3"
          >
            <h2 className="font-display font-bold text-3xl text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Quick answers to the most common questions about Helium Dock.
            </p>
          </motion.div>
          <div className="space-y-3" data-ocid="contact.faq.list">
            {FAQS.map((faq, i) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
