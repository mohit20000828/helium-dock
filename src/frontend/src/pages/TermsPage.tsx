import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Layout } from "../components/Layout";

const LAST_UPDATED = "April 15, 2025";

const TOC = [
  { id: "acceptance", label: "Acceptance of Terms" },
  { id: "description", label: "Description of Service" },
  { id: "eligibility", label: "Eligibility" },
  { id: "accounts", label: "Accounts & Authentication" },
  { id: "acceptable-use", label: "Acceptable Use" },
  { id: "prohibited", label: "Prohibited Actions" },
  { id: "intellectual-property", label: "Intellectual Property" },
  { id: "user-content", label: "User-Generated Content" },
  { id: "disclaimers", label: "Disclaimers of Warranties" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "indemnification", label: "Indemnification" },
  { id: "termination", label: "Termination" },
  { id: "governing-law", label: "Governing Law" },
  { id: "changes", label: "Changes to Terms" },
  { id: "contact", label: "Contact Information" },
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
      name: "Terms of Service",
      item: "https://www.heliumdock.com/terms",
    },
  ],
};

function Section({
  id,
  title,
  children,
}: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <h2 className="font-display font-semibold text-xl text-foreground border-b border-border pb-2">
        {title}
      </h2>
      <div className="space-y-3 text-muted-foreground leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export function TermsPage() {
  // Inject JSON-LD breadcrumb schema imperatively (React JSX escapes script children)
  useEffect(() => {
    let script = document.querySelector<HTMLScriptElement>(
      'script[data-id="terms-ld"]',
    );
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-id", "terms-ld");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(BREADCRUMB_SCHEMA);
    return () => {
      script?.remove();
    };
  }, []);

  return (
    <Layout>
      {/* Header */}
      <section className="bg-card border-b border-border py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <Badge
              variant="secondary"
              className="font-mono text-xs uppercase tracking-widest"
            >
              Legal
            </Badge>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground">
              Terms of Service
            </h1>
            <p className="text-muted-foreground">
              Last updated:{" "}
              <span className="text-foreground font-medium">
                {LAST_UPDATED}
              </span>
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              Please read these Terms carefully before using Helium Dock. By
              accessing or using the platform, you agree to be legally bound by
              these Terms.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="bg-background py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
            {/* Table of Contents */}
            <aside className="lg:col-span-1">
              <div className="sticky top-6 bg-card border border-border rounded-xl p-5 space-y-1">
                <p className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide">
                  Contents
                </p>
                {TOC.map((item, i) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-start gap-2 py-1.5 text-sm text-muted-foreground hover:text-primary transition-colors-fast group"
                    data-ocid={`terms.toc.item.${i + 1}`}
                  >
                    <span className="text-primary/40 font-mono text-xs mt-0.5 group-hover:text-primary/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </aside>

            {/* Content */}
            <main className="lg:col-span-3 space-y-10">
              <Section id="acceptance" title="1. Acceptance of Terms">
                <p>
                  These Terms of Service ("Terms") constitute a legally binding
                  agreement between you ("User", "you", or "your") and Helium
                  Dock ("we", "our", or "us") governing your access to and use
                  of the Helium Dock platform, website, interactive instruments,
                  lesson content, and all related services (collectively, the
                  "Service") available at{" "}
                  <a
                    href="https://www.heliumdock.com"
                    className="text-primary hover:underline"
                  >
                    www.heliumdock.com
                  </a>
                  .
                </p>
                <p>
                  By accessing or using the Service in any way — including
                  browsing the website, playing instruments, accessing lessons,
                  or submitting any information — you acknowledge that you have
                  read, understood, and agree to be bound by these Terms, our
                  Privacy Policy, and any additional terms that may apply to
                  specific features of the Service.
                </p>
                <p>
                  <span className="text-foreground font-medium">
                    If you do not agree
                  </span>{" "}
                  to these Terms, you must immediately discontinue your use of
                  the Service. These Terms supersede any prior agreements
                  between you and Helium Dock relating to the Service.
                </p>
              </Section>

              <Section id="description" title="2. Description of Service">
                <p>
                  Helium Dock is an online music learning and practice platform
                  that provides:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    <span className="text-foreground font-medium">
                      Interactive Instruments:
                    </span>{" "}
                    Browser-based playable instruments including Harmonium,
                    Tabla, Tanpura, Piano, Drum Pad, Guitar, Synth, Voice
                    Trainer, and Raga Trainer.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Structured Lessons:
                    </span>{" "}
                    Educational content covering Indian classical and
                    contemporary music, from basic sargam to advanced ragas and
                    improvisation.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Practice Tools:
                    </span>{" "}
                    Session tracking, progress monitoring, and guided practice
                    plans.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Educational Blog:
                    </span>{" "}
                    Articles on music theory, technique, history, and learning
                    strategies.
                  </li>
                </ul>
                <p>
                  We reserve the right to modify, enhance, suspend, or
                  discontinue any aspect of the Service at any time without
                  notice, provided that we will make reasonable efforts to
                  communicate material changes in advance.
                </p>
              </Section>

              <Section id="eligibility" title="3. Eligibility">
                <p>The Service is open to users of all ages. However:</p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    Users under 13 years of age may only use the Service under
                    parental or guardian supervision. By creating an account or
                    submitting personal information, you represent that you are
                    at least 13 years old or have parental consent.
                  </li>
                  <li>
                    Users between 13 and 18 years old ("minors") may use the
                    Service but must have parental or guardian consent to these
                    Terms.
                  </li>
                  <li>
                    The interactive instrument features (the core of Helium
                    Dock) are available to all users regardless of age, without
                    any account creation required.
                  </li>
                </ul>
                <p>
                  By using account features, you represent and warrant that you
                  have the legal capacity to enter into these Terms or have
                  obtained required parental consent.
                </p>
              </Section>

              <Section id="accounts" title="4. Accounts & Authentication">
                <p>
                  Helium Dock uses Internet Identity — a cryptographic,
                  passwordless authentication system built on the Internet
                  Computer. When you create an account:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    You are assigned a unique, pseudonymous principal ID that
                    identifies you on the Internet Computer network.
                  </li>
                  <li>
                    You are responsible for maintaining the security of your
                    Internet Identity anchor and all registered devices.
                  </li>
                  <li>
                    You agree to notify us immediately if you become aware of
                    unauthorized access to your account.
                  </li>
                  <li>
                    We are not liable for any loss or damage resulting from
                    unauthorized use of your account if you fail to maintain
                    adequate security.
                  </li>
                </ul>
                <p>
                  You may not create accounts using automated methods or bots.
                  One person may maintain one primary account; creating multiple
                  accounts to circumvent restrictions is prohibited.
                </p>
              </Section>

              <Section id="acceptable-use" title="5. Acceptable Use">
                <p>
                  You may use the Service for lawful, personal, and educational
                  purposes only. Acceptable uses include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    Playing and practicing instruments for personal music
                    learning
                  </li>
                  <li>
                    Accessing lesson content to learn music theory, sargam,
                    ragas, and technique
                  </li>
                  <li>Tracking your personal practice progress and sessions</li>
                  <li>
                    Sharing your progress and learnings with others (e.g.,
                    social media screenshots)
                  </li>
                  <li>Accessing our blog content for educational enrichment</li>
                  <li>
                    Contacting us for support, feedback, or collaboration
                    inquiries
                  </li>
                </ul>
                <p>
                  Teachers and music educators may use Helium Dock in classroom
                  or online teaching settings for non-commercial educational
                  purposes, subject to these Terms.
                </p>
              </Section>

              <Section id="prohibited" title="6. Prohibited Actions">
                <p>You agree NOT to engage in any of the following:</p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    <span className="text-foreground font-medium">
                      Unauthorized access:
                    </span>{" "}
                    Attempting to access, probe, or test the security of our
                    systems, databases, or canister code without our express
                    written permission.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Reverse engineering:
                    </span>{" "}
                    Decompiling, reverse engineering, disassembling, or
                    attempting to derive the source code of proprietary
                    components of the Service.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Commercial exploitation:
                    </span>{" "}
                    Reproducing, redistributing, sublicensing, selling, or
                    commercially exploiting lesson content, instrument designs,
                    or any platform content without written authorization.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Automated abuse:
                    </span>{" "}
                    Using bots, scrapers, crawlers, or automated tools to access
                    or extract content from the platform at scale.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Harmful content:
                    </span>{" "}
                    Submitting or transmitting any content that is unlawful,
                    harmful, defamatory, obscene, or that violates any
                    third-party rights.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Impersonation:
                    </span>{" "}
                    Impersonating Helium Dock staff, other users, or any other
                    person or entity.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Network interference:
                    </span>{" "}
                    Introducing malware, viruses, or any code designed to
                    interfere with the operation of the Service or its
                    underlying infrastructure.
                  </li>
                </ul>
                <p>
                  Violation of these prohibitions may result in immediate
                  account termination and, where applicable, legal action.
                </p>
              </Section>

              <Section
                id="intellectual-property"
                title="7. Intellectual Property"
              >
                <p>
                  <span className="text-foreground font-medium">
                    Our Content.
                  </span>{" "}
                  All content provided by Helium Dock — including but not
                  limited to instrument interfaces, visual designs, UI/UX
                  elements, lesson text, audio samples, blog articles, graphics,
                  logos, and educational curricula — is the exclusive
                  intellectual property of Helium Dock or its licensors and is
                  protected by copyright, trademark, and other applicable
                  intellectual property laws.
                </p>
                <p>
                  <span className="text-foreground font-medium">
                    License to You.
                  </span>{" "}
                  We grant you a limited, non-exclusive, non-transferable,
                  revocable license to access and use the Service for personal,
                  non-commercial educational purposes. This license does not
                  include the right to:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>
                    Reproduce or distribute platform content for commercial
                    purposes
                  </li>
                  <li>
                    Create derivative works based on proprietary content without
                    permission
                  </li>
                  <li>Remove or alter any copyright or proprietary notices</li>
                </ul>
                <p>
                  <span className="text-foreground font-medium">
                    Music Theory & Open Culture.
                  </span>{" "}
                  Musical scales, ragas, rhythmic patterns (talas), music theory
                  concepts, and sargam notation are part of the global musical
                  commons and are not claimed as intellectual property of Helium
                  Dock. Our intellectual property lies in the specific
                  implementation, presentation, interactive design, and
                  educational structuring of this content.
                </p>
                <p>
                  <span className="text-foreground font-medium">
                    Open Source Components.
                  </span>{" "}
                  Helium Dock incorporates open-source software including
                  Tone.js, React, and others. These components retain their
                  original licenses. Our use complies with all applicable
                  open-source license requirements.
                </p>
              </Section>

              <Section id="user-content" title="8. User-Generated Content">
                <p>
                  If you submit any content to Helium Dock — including contact
                  messages, feedback, or practice notes — you grant us a
                  non-exclusive, worldwide, royalty-free license to use, store,
                  and process that content solely for the purpose of operating
                  and improving the Service.
                </p>
                <p>You represent and warrant that:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>You own or have the right to submit the content</li>
                  <li>The content does not infringe any third-party rights</li>
                  <li>The content does not violate any applicable laws</li>
                </ul>
                <p>
                  We reserve the right to remove any user-submitted content that
                  violates these Terms or is otherwise objectionable, at our
                  sole discretion.
                </p>
              </Section>

              <Section id="disclaimers" title="9. Disclaimers of Warranties">
                <p>
                  <span className="text-foreground font-semibold uppercase text-sm">
                    THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE"
                    BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR
                    IMPLIED.
                  </span>
                </p>
                <p>
                  To the fullest extent permitted by applicable law, Helium Dock
                  expressly disclaims all warranties, including but not limited
                  to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    <span className="text-foreground font-medium">
                      Merchantability:
                    </span>{" "}
                    We do not warrant that the Service will meet your specific
                    requirements or that results obtained will be accurate or
                    reliable.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Fitness for purpose:
                    </span>{" "}
                    We do not warrant that the Service is suitable for any
                    particular purpose, including professional music training or
                    examination preparation.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Uninterrupted availability:
                    </span>{" "}
                    We do not guarantee that the Service will be continuously
                    available, error-free, or free from viruses or other harmful
                    components.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Audio accuracy:
                    </span>{" "}
                    While we strive for authentic instrument sounds using
                    Tone.js synthesis, instrument audio is synthesized and may
                    not perfectly replicate acoustic instruments.
                  </li>
                </ul>
                <p>
                  Some jurisdictions do not allow the exclusion of implied
                  warranties. In such cases, the above disclaimers apply to the
                  maximum extent permitted by law.
                </p>
              </Section>

              <Section id="liability" title="10. Limitation of Liability">
                <p>
                  <span className="text-foreground font-semibold uppercase text-sm">
                    TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, HELIUM
                    DOCK AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS
                    SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
                    CONSEQUENTIAL, OR PUNITIVE DAMAGES.
                  </span>
                </p>
                <p>
                  This limitation applies regardless of the cause of action and
                  includes damages arising from:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    Loss of data, revenue, profits, goodwill, or business
                    opportunities
                  </li>
                  <li>
                    Personal injury resulting from your use or inability to use
                    the Service
                  </li>
                  <li>
                    Unauthorized access to or alteration of your data or
                    transmissions (beyond our reasonable control)
                  </li>
                  <li>
                    Conduct or content of third parties on or through the
                    Service
                  </li>
                  <li>Any bugs, errors, or inaccuracies in the Service</li>
                </ul>
                <p>
                  In jurisdictions that do not allow the exclusion or limitation
                  of liability for certain types of damages, our liability is
                  limited to the maximum extent permitted by applicable law. Our
                  total cumulative liability to you for any claims arising from
                  or related to these Terms or the Service shall not exceed the
                  amount you paid to us (if any) in the six months prior to the
                  claim.
                </p>
              </Section>

              <Section id="indemnification" title="11. Indemnification">
                <p>
                  You agree to indemnify, defend, and hold harmless Helium Dock
                  and its officers, directors, employees, affiliates, agents,
                  licensors, and service providers from and against any claims,
                  liabilities, damages, judgments, awards, losses, costs,
                  expenses, or fees (including reasonable attorneys' fees)
                  arising out of or relating to:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Your violation of these Terms</li>
                  <li>
                    Your use of the Service in a manner not authorized by these
                    Terms
                  </li>
                  <li>Your violation of any third-party rights</li>
                  <li>Any content you submit to the Service</li>
                </ul>
              </Section>

              <Section id="termination" title="12. Termination">
                <p>
                  <span className="text-foreground font-medium">By You.</span>{" "}
                  You may stop using the Service at any time. If you have an
                  account, you may request account deletion via our contact
                  page. Upon deletion, your practice data and progress records
                  will be cleared from active canister state within 30 days.
                </p>
                <p>
                  <span className="text-foreground font-medium">By Us.</span> We
                  reserve the right to suspend or terminate your access to the
                  Service, with or without notice, if:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>You violate any provision of these Terms</li>
                  <li>
                    Your conduct poses a risk to the platform or other users
                  </li>
                  <li>We are required to do so by law</li>
                  <li>
                    We discontinue the Service (with reasonable advance notice
                    where possible)
                  </li>
                </ul>
                <p>
                  Sections 7 (Intellectual Property), 9 (Disclaimers), 10
                  (Limitation of Liability), 11 (Indemnification), and 13
                  (Governing Law) survive termination of these Terms.
                </p>
              </Section>

              <Section id="governing-law" title="13. Governing Law">
                <p>
                  These Terms and any disputes arising from them shall be
                  governed by and construed in accordance with the laws of
                  India, without regard to its conflict of law provisions.
                </p>
                <p>
                  Any legal proceedings relating to these Terms shall be brought
                  exclusively in the competent courts of India. If you are
                  located outside India, you consent to jurisdiction in India
                  for any disputes arising under these Terms.
                </p>
                <p>
                  Notwithstanding the above, we may seek injunctive or other
                  equitable relief in any jurisdiction to protect our
                  intellectual property rights.
                </p>
              </Section>

              <Section id="changes" title="14. Changes to Terms">
                <p>
                  We reserve the right to modify these Terms at any time. When
                  we make material changes, we will:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>
                    Update the "Last updated" date at the top of this page
                  </li>
                  <li>
                    Display a notice on the platform for at least 14 days before
                    changes take effect
                  </li>
                  <li>
                    Where we have your contact information, send an email
                    notification for significant changes
                  </li>
                </ul>
                <p>
                  Your continued use of the Service after the effective date of
                  any modifications constitutes your acceptance of the updated
                  Terms. If you do not agree to the updated Terms, you must stop
                  using the Service before the effective date.
                </p>
              </Section>

              <Section id="contact" title="15. Contact Information">
                <p>
                  If you have questions about these Terms of Service or need to
                  report a violation, please contact us:
                </p>
                <div className="bg-muted/40 border border-border rounded-xl p-5 space-y-1">
                  <p className="text-foreground font-medium">Helium Dock</p>
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:hello@heliumdock.com"
                      className="text-primary hover:underline"
                    >
                      hello@heliumdock.com
                    </a>
                  </p>
                  <p>Website: www.heliumdock.com</p>
                  <p>Support Hours: Monday–Friday, 9AM–6PM IST</p>
                </div>
              </Section>
            </main>
          </div>
        </div>
      </div>
    </Layout>
  );
}
