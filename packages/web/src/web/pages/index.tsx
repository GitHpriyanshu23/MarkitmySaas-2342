import { useState, useEffect, useRef } from "react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_171521_25968ba2-b594-4b32-aab7-f6b69398a6fa.mp4";

const features = [
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Launch at Lightning Speed",
    description: "Go from idea to live product in days, not months. Our streamlined workflow removes every blocker.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Built-in Marketing Tools",
    description: "SEO, analytics, social sharing — everything your SaaS needs to grow, baked right in from day one.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Customer-First Design",
    description: "Every feature is crafted around what your customers actually need — reducing churn and increasing retention.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Enterprise-Grade Security",
    description: "Bank-level encryption, SOC 2 compliance, and automatic backups — so you can focus on shipping.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Seamless Integrations",
    description: "Connect to 100+ tools your team already uses — Stripe, Slack, HubSpot, and more, in one click.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
      </svg>
    ),
    title: "24 / 7 Support",
    description: "Our expert team is always on hand. Real humans, not bots — ready to solve your problems fast.",
  },
];

const faqs = [
  {
    q: "What exactly is MarkitmySaas?",
    a: "MarkitmySaas is an all-in-one platform that helps SaaS founders build, market, and grow their products. It combines launch tooling, marketing automation, and analytics in a single dashboard.",
  },
  {
    q: "How quickly can I get started?",
    a: "Most users are live within a day. Set up your product, connect your tools, and you're ready to acquire your first customers.",
  },
  {
    q: "Is it suitable for early-stage startups?",
    a: "Absolutely. MarkitmySaas is designed for founders at every stage — from pre-launch to scale. Our plans grow with you.",
  },
  {
    q: "What integrations are supported?",
    a: "We natively integrate with Stripe, Slack, HubSpot, Intercom, Google Analytics, Mailchimp, and 100+ more tools via Zapier.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. All data is encrypted in transit and at rest. We maintain SOC 2 Type II compliance and conduct regular third-party security audits.",
  },
];

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("revealed")),
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`} onClick={() => setOpen(!open)}>
      <div className="faq-question">
        <span>{q}</span>
        <svg className={`faq-chevron ${open ? "rotated" : ""}`} width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {open && <div className="faq-answer">{a}</div>}
    </div>
  );
}

export default function Index() {
  useScrollReveal();
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="lp-root">

      {/* ── NAV ── */}
      <nav className="lp-nav">
        <div className="lp-nav-inner">
          <a href="/" className="lp-logo">Markit<span className="lp-logo-accent">mySaas</span></a>
          <a href="#use-it" className="lp-cta-btn nav-btn">Use It</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="lp-hero">
        <div className="lp-video-wrapper reveal">
          {/* Video */}
          <video
            ref={videoRef}
            src={VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            className="lp-hero-video"
          />
          {/* Overlay */}
          <div className="lp-hero-overlay">
            <div className="lp-hero-text">
              <p className="lp-eyebrow">Introducing MarkitmySaas</p>
              <h1 className="lp-headline">
                Market Your SaaS.<br />
                <em>Without the guesswork.</em>
              </h1>
              <p className="lp-subheadline">
                The platform built for SaaS founders who want to grow faster —
                launch, market, and scale, all in one place.
              </p>
              <div className="lp-hero-actions">
                <a href="#use-it" className="lp-cta-btn lp-cta-lg">Use It</a>
                <a href="#features" className="lp-ghost-btn">See Features</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="lp-features">
        <div className="lp-section-inner">
          <div className="lp-section-header reveal">
            <p className="lp-eyebrow lp-eyebrow-blue">Why MarkitmySaas</p>
            <h2 className="lp-section-title">Everything you need to grow</h2>
            <p className="lp-section-sub">Stop duct-taping tools together. One platform, every lever you need.</p>
          </div>
          <div className="lp-features-grid">
            {features.map((f, i) => (
              <div key={i} className="lp-feature-card reveal">
                <div className="lp-feature-icon">{f.icon}</div>
                <h3 className="lp-feature-title">{f.title}</h3>
                <p className="lp-feature-desc">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section id="use-it" className="lp-cta-band">
        <div className="lp-section-inner lp-cta-band-inner reveal">
          <div>
            <h2 className="lp-cta-band-title">Ready to start growing?</h2>
            <p className="lp-cta-band-sub">Join thousands of SaaS founders already using MarkitmySaas.</p>
          </div>
          <a href="#use-it" className="lp-cta-btn lp-cta-lg lp-cta-white">Use It — It's Free</a>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="lp-faq">
        <div className="lp-section-inner lp-faq-inner">
          <div className="lp-section-header reveal">
            <p className="lp-eyebrow lp-eyebrow-blue">FAQ</p>
            <h2 className="lp-section-title">Questions? Answered.</h2>
          </div>
          <div className="lp-faq-list reveal">
            {faqs.map((item, i) => <FAQItem key={i} q={item.q} a={item.a} />)}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <div className="lp-footer-left">
            <a href="/" className="lp-logo lp-logo-footer">Markit<span className="lp-logo-accent-footer">mySaas</span></a>
            <p className="lp-footer-tagline">The growth platform for ambitious SaaS founders.</p>
          </div>
          <div className="lp-footer-links">
            <div className="lp-footer-col">
              <span className="lp-footer-col-title">Product</span>
              <a href="#features">Features</a>
              <a href="#use-it">Get Started</a>
            </div>
            <div className="lp-footer-col">
              <span className="lp-footer-col-title">Company</span>
              <a href="#">About</a>
              <a href="#">Blog</a>
            </div>
            <div className="lp-footer-col">
              <span className="lp-footer-col-title">Legal</span>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
          </div>
        </div>
        <div className="lp-footer-bottom">
          <span>© 2026 MarkitmySaas. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
