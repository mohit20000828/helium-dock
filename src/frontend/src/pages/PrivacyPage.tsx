import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Layout } from "../components/Layout";

const LAST_UPDATED = "April 15, 2025";

const TOC = [
  { id: "introduction", label: "Introduction" },
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use", label: "How We Use Your Information" },
  { id: "data-storage", label: "Data Storage & Security" },
  { id: "cookies", label: "Cookies & Tracking Technologies" },
  { id: "third-parties", label: "Third-Party Services" },
  { id: "childrens-privacy", label: "Children's Privacy" },
  { id: "user-rights", label: "Your Rights" },
  { id: "data-retention", label: "Data Retention" },
  { id: "international", label: "International Transfers" },
  { id: "changes", label: "Changes to This Policy" },
  { id: "contact", label: "Contact Us" },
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
      name: "Privacy Policy",
      item: "https://www.heliumdock.com/privacy",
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

export function PrivacyPage() {
  // Inject JSON-LD breadcrumb schema imperatively (React JSX escapes script children)
  useEffect(() => {
    let script = document.querySelector<HTMLScriptElement>(
      'script[data-id="privacy-ld"]',
    );
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-id", "privacy-ld");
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
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Last updated:{" "}
              <span className="text-foreground font-medium">
                {LAST_UPDATED}
              </span>
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              At Helium Dock, your privacy matters. This policy explains what
              data we collect, how we use it, and the rights you have over your
              personal information.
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
                    data-ocid={`privacy.toc.item.${i + 1}`}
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
              <Section id="introduction" title="1. Introduction">
                <p>
                  Welcome to Helium Dock ("we", "our", or "us"). Helium Dock is
                  an online music learning and practice platform accessible at{" "}
                  <a
                    href="https://www.heliumdock.com"
                    className="text-primary hover:underline"
                  >
                    www.heliumdock.com
                  </a>
                  . We are committed to protecting your personal information and
                  your right to privacy.
                </p>
                <p>
                  This Privacy Policy describes how we collect, use, disclose,
                  and safeguard your information when you visit our platform,
                  use our interactive instruments, or communicate with us.
                  Please read it carefully.
                </p>
                <p>
                  By using Helium Dock, you agree to the collection and use of
                  information in accordance with this policy. If you do not
                  agree, please discontinue use of the platform.
                </p>
              </Section>

              <Section
                id="information-we-collect"
                title="2. Information We Collect"
              >
                <p>We collect information in the following categories:</p>
                <p className="font-medium text-foreground">
                  a) Information You Provide Directly
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>
                    Name and email address when you contact us via our contact
                    form
                  </li>
                  <li>Messages or feedback you submit through the platform</li>
                  <li>
                    Your Internet Identity principal (a pseudonymous identifier)
                    when you log in
                  </li>
                  <li>
                    Practice session data you choose to save (instrument type,
                    duration)
                  </li>
                  <li>Lesson completion records you choose to track</li>
                </ul>
                <p className="font-medium text-foreground mt-4">
                  b) Information Collected Automatically
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>
                    Browser type and version, operating system, device type
                  </li>
                  <li>
                    Pages visited, time spent on page, and navigation patterns
                  </li>
                  <li>IP address (anonymized for analytics)</li>
                  <li>
                    Referring URLs and search terms that led you to the platform
                  </li>
                  <li>Theme preference (dark/light mode) stored locally</li>
                </ul>
                <p className="font-medium text-foreground mt-4">
                  c) Information We Do NOT Collect
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Payment card or financial information</li>
                  <li>Government-issued identification</li>
                  <li>
                    Audio recordings from your microphone (Voice Trainer runs
                    locally in-browser)
                  </li>
                  <li>Location beyond country-level analytics</li>
                </ul>
              </Section>

              <Section id="how-we-use" title="3. How We Use Your Information">
                <p>
                  We use the information we collect for the following purposes:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    <span className="text-foreground font-medium">
                      Operating the platform:
                    </span>{" "}
                    Displaying personalized lesson progress, practice history,
                    and instrument preferences.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Customer support:
                    </span>{" "}
                    Responding to contact form submissions and resolving
                    technical issues.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Platform improvement:
                    </span>{" "}
                    Analyzing aggregate usage data to improve instrument
                    responsiveness, lesson structure, and new feature
                    development.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Communications:
                    </span>{" "}
                    Sending service-related emails (e.g., updates to these
                    policies). We will never send unsolicited marketing emails
                    without your explicit consent.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Security & fraud prevention:
                    </span>{" "}
                    Monitoring for abuse and protecting the integrity of the
                    platform.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Legal compliance:
                    </span>{" "}
                    Fulfilling legal obligations under applicable laws.
                  </li>
                </ul>
                <p>
                  We will never sell, rent, or trade your personal information
                  to third parties for commercial purposes.
                </p>
              </Section>

              <Section id="data-storage" title="4. Data Storage & Security">
                <p>
                  Helium Dock is built on the Internet Computer blockchain.
                  Persistent user data (practice sessions, lesson progress,
                  contact submissions) is stored in canister smart contracts on
                  the Internet Computer network, operated by the Internet
                  Computer Protocol (ICP).
                </p>
                <p>
                  Data stored on the Internet Computer is replicated across a
                  decentralized network of nodes and protected by cryptographic
                  protocols. No single entity — including us — has unilateral
                  ability to delete or alter this data without going through the
                  normal canister update process.
                </p>
                <p>
                  We implement industry-standard security measures including:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>HTTPS/TLS encryption for all data in transit</li>
                  <li>
                    Authentication via Internet Identity (cryptographic,
                    passwordless)
                  </li>
                  <li>Regular security audits of canister code</li>
                  <li>
                    Principle of least privilege for canister controller access
                  </li>
                </ul>
                <p>
                  While we take every reasonable precaution, no system is 100%
                  secure. If you believe your account or data has been
                  compromised, please contact us immediately at{" "}
                  <a
                    href="mailto:hello@heliumdock.com"
                    className="text-primary hover:underline"
                  >
                    hello@heliumdock.com
                  </a>
                  .
                </p>
              </Section>

              <Section id="cookies" title="5. Cookies & Tracking Technologies">
                <p>
                  Helium Dock uses a minimal set of cookies and browser storage
                  to enhance your experience:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-muted/60">
                        <th className="text-left px-4 py-2 text-foreground font-medium border-b border-border">
                          Type
                        </th>
                        <th className="text-left px-4 py-2 text-foreground font-medium border-b border-border">
                          Purpose
                        </th>
                        <th className="text-left px-4 py-2 text-foreground font-medium border-b border-border">
                          Duration
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          type: "Theme preference",
                          purpose: "Remembers dark/light mode selection",
                          duration: "Persistent (localStorage)",
                        },
                        {
                          type: "Internet Identity session",
                          purpose: "Maintains your authenticated session",
                          duration: "Session (cleared on logout)",
                        },
                        {
                          type: "Analytics (aggregated)",
                          purpose:
                            "Anonymous page-view counting to improve content",
                          duration: "30 days (anonymized)",
                        },
                      ].map((row) => (
                        <tr
                          key={row.type}
                          className={
                            row.type === "Internet Identity session"
                              ? "bg-muted/20"
                              : ""
                          }
                        >
                          <td className="px-4 py-2 text-foreground">
                            {row.type}
                          </td>
                          <td className="px-4 py-2">{row.purpose}</td>
                          <td className="px-4 py-2">{row.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  We do <span className="text-foreground font-medium">not</span>{" "}
                  use:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Third-party advertising cookies or tracking pixels</li>
                  <li>Cross-site tracking technologies</li>
                  <li>Fingerprinting or behavioral profiling</li>
                </ul>
                <p>
                  You can manage or disable cookies in your browser settings.
                  Disabling analytics cookies will not impact your ability to
                  use Helium Dock.
                </p>
              </Section>

              <Section id="third-parties" title="6. Third-Party Services">
                <p>
                  To operate the platform effectively, we integrate with a
                  limited number of trusted third-party services:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    <span className="text-foreground font-medium">
                      Internet Computer / DFINITY Foundation:
                    </span>{" "}
                    Provides the underlying blockchain infrastructure. Data
                    stored in canisters is subject to the ICP network's
                    operating protocols.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Cloudflare:
                    </span>{" "}
                    Used for CDN, DDoS protection, and performance optimization.
                    Cloudflare may process request metadata (IP addresses) in
                    accordance with their{" "}
                    <a
                      href="https://www.cloudflare.com/privacypolicy/"
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Privacy Policy
                    </a>
                    .
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Tone.js / CDN fonts:
                    </span>{" "}
                    Open-source audio library and web fonts loaded from our
                    servers. No personal data is shared with these providers.
                  </li>
                </ul>
                <p>
                  We do not share your personal information with any other third
                  parties without your explicit consent, except as required by
                  law.
                </p>
              </Section>

              <Section id="childrens-privacy" title="7. Children's Privacy">
                <p>
                  Helium Dock is designed for learners of all ages, including
                  children. However, we comply with applicable children's
                  privacy laws including COPPA (Children's Online Privacy
                  Protection Act) and GDPR-K.
                </p>
                <p>
                  We do not knowingly collect personal information from children
                  under the age of 13 without verified parental consent. The
                  platform's interactive instruments work without any account
                  creation, and no personal data is required to explore and play
                  instruments.
                </p>
                <p>
                  If you believe a child under 13 has submitted personal data to
                  us (e.g., via the contact form), please contact us at{" "}
                  <a
                    href="mailto:hello@heliumdock.com"
                    className="text-primary hover:underline"
                  >
                    hello@heliumdock.com
                  </a>{" "}
                  and we will promptly delete such information.
                </p>
              </Section>

              <Section id="user-rights" title="8. Your Rights">
                <p>
                  Depending on your jurisdiction, you may have the following
                  rights regarding your personal data:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    <span className="text-foreground font-medium">
                      Right to Access:
                    </span>{" "}
                    Request a copy of the personal data we hold about you.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Right to Rectification:
                    </span>{" "}
                    Request correction of inaccurate or incomplete data.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Right to Erasure ("Right to be Forgotten"):
                    </span>{" "}
                    Request deletion of your personal data. Note: data stored
                    on-chain cannot be retroactively deleted from the blockchain
                    history, but can be cleared from active canister state.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Right to Data Portability:
                    </span>{" "}
                    Receive your data in a structured, machine-readable format.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Right to Object:
                    </span>{" "}
                    Object to certain types of processing (e.g., analytics).
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Right to Withdraw Consent:
                    </span>{" "}
                    Where processing is based on consent, withdraw it at any
                    time without affecting prior processing.
                  </li>
                </ul>
                <p>
                  To exercise any of these rights, contact us at{" "}
                  <a
                    href="mailto:hello@heliumdock.com"
                    className="text-primary hover:underline"
                  >
                    hello@heliumdock.com
                  </a>
                  . We will respond within 30 days. We may need to verify your
                  identity before processing your request.
                </p>
              </Section>

              <Section id="data-retention" title="9. Data Retention">
                <p>
                  We retain your personal data only as long as necessary for the
                  purposes outlined in this policy:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    <span className="text-foreground font-medium">
                      Contact form submissions:
                    </span>{" "}
                    Retained for up to 2 years to track and follow up on support
                    inquiries.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Practice session data:
                    </span>{" "}
                    Retained as long as you use the platform. Deleted within 30
                    days of a deletion request.
                  </li>
                  <li>
                    <span className="text-foreground font-medium">
                      Analytics data:
                    </span>{" "}
                    Anonymized and aggregated after 90 days; raw data deleted.
                  </li>
                </ul>
              </Section>

              <Section id="international" title="10. International Transfers">
                <p>
                  Helium Dock serves students globally. The Internet Computer
                  network on which your data is stored operates across nodes in
                  multiple jurisdictions worldwide, including the European
                  Union, United States, and Asia-Pacific.
                </p>
                <p>
                  By using Helium Dock, you consent to the transfer and
                  processing of your data across these jurisdictions. We rely on
                  appropriate safeguards, including the decentralized nature of
                  the Internet Computer protocol, to protect your data during
                  international transfers.
                </p>
                <p>
                  For users in the European Economic Area (EEA), we rely on the
                  following legal bases for processing: (a) your consent, (b)
                  performance of a contract, or (c) our legitimate interests in
                  providing and improving the platform.
                </p>
              </Section>

              <Section id="changes" title="11. Changes to This Policy">
                <p>
                  We may update this Privacy Policy from time to time. When we
                  make material changes, we will update the "Last updated" date
                  at the top of this page and, where appropriate, provide a more
                  prominent notice (such as a banner on the platform).
                </p>
                <p>
                  We encourage you to review this policy periodically. Continued
                  use of Helium Dock after changes take effect constitutes your
                  acceptance of the updated policy.
                </p>
              </Section>

              <Section id="contact" title="12. Contact Us">
                <p>
                  If you have any questions, concerns, or requests regarding
                  this Privacy Policy or our data practices, please contact us:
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
