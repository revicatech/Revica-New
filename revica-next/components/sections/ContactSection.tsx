// @ts-nocheck
"use client";
import { useRef, useState } from "react";
import { ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateButtonIcons } from "@/lib/sectionAnimations";
import { createSubmission } from "@/lib/api";

const maskStyle = { position: "relative" as const, display: "block" as const, overflow: "hidden" as const };
const innerStyle = { position: "relative" as const, display: "block" as const };

const INFO_ITEMS = [
  {
    label: "Email",
    value: "hello@revica.studio",
    href: "mailto:hello@revica.studio",
  },
  {
    label: "Phone",
    value: "+44 7916 621 606",
    href: "tel:+447916621606",
  },
  {
    label: "Based",
    value: "London, UK — Remote-First",
    href: null,
  },
];

const SERVICES = [
  "Web Design & Development",
  "Brand Identity",
  "UI / UX Design",
  "Mobile Applications",
  "AI-Powered Products",
  "Content Strategy",
];

export default function ContactSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateButtonIcons(root);

    // Title lines reveal
    const titleBlock = root.querySelector(".contact-title-block");
    if (titleBlock) {
      const lines = titleBlock.querySelectorAll("[class*='gsap_split_line']:not([class*='-mask'])");
      if (lines.length) {
        gsap.fromTo(lines, { opacity: 0, yPercent: 100 }, {
          opacity: 1, yPercent: 0, duration: 0.85, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: titleBlock, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }

    // Info cards stagger
    const infoCards = root.querySelectorAll(".contact-info-card");
    if (infoCards.length) {
      gsap.fromTo(infoCards, { opacity: 0, y: 32 }, {
        opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: infoCards[0], start: "top 88%", toggleActions: "play none none none" },
      });
    }

    // Form fade-up
    const form = root.querySelector(".contact-form-wrapper");
    if (form) {
      gsap.fromTo(form, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: form, start: "top 85%", toggleActions: "play none none none" },
      });
    }
  }, { scope: rootRef });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      await createSubmission({
        name: data.get("name") as string,
        email: data.get("email") as string,
        company: (data.get("company") as string) || undefined,
        service: (data.get("service") as string) || undefined,
        message: data.get("message") as string,
      });
      setSubmitted(true);
    } catch (err) {
      setError((err as Error).message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact-section" ref={rootRef}>
      <div className="container">
        <div className="page-vertical-padding">

          {/* Top: caption + title */}
          <div style={{ marginBottom: "5rem" }}>
            <div className="caption" style={{ marginBottom: "2rem" }}>
              <img
                loading="lazy"
                src="/assets/images/caption-icon.svg"
                alt="Caption Icon"
                className="caption-icon uf-spin"
              />
              <div className="paragraph-p2">Contact</div>
            </div>

            <div
              className="contact-title-block"
              aria-label="Start a conversation"
            >
              <div className="gsap_split_line gsap_split_line1-mask" aria-hidden="true" style={maskStyle}>
                <div className="gsap_split_line gsap_split_line1" aria-hidden="true" style={innerStyle}>
                  <div className="heading-style-h2">Start a <span className="italic-text">conversation</span></div>
                </div>
              </div>
              <div className="gsap_split_line gsap_split_line2-mask" aria-hidden="true" style={maskStyle}>
                <div className="gsap_split_line gsap_split_line2" aria-hidden="true" style={innerStyle}>
                  <div className="heading-style-h2">with our team.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Two-column layout: info left, form right */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.6fr",
              gap: "5rem",
              alignItems: "start",
            }}
            className="contact-grid"
          >
            {/* Left: contact info + services list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>

              {/* Info cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {INFO_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="contact-info-card"
                    style={{
                      borderTop: "1px solid rgba(13,13,13,0.12)",
                      paddingTop: "1.25rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.35rem",
                    }}
                  >
                    <div className="paragraph-p2" style={{ opacity: 0.5, fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="heading-style-h6"
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="heading-style-h6">{item.value}</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Services we cover */}
              <div>
                <div
                  className="paragraph-p2"
                  style={{ opacity: 0.5, fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}
                >
                  What we do
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {SERVICES.map((s) => (
                    <span
                      key={s}
                      style={{
                        border: "1px solid rgba(13,13,13,0.18)",
                        borderRadius: "100px",
                        padding: "0.35rem 0.9rem",
                        fontSize: "0.82rem",
                        color: "rgb(13,13,13)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="contact-form-wrapper">
              {submitted ? (
                <div
                  style={{
                    padding: "3rem",
                    background: "rgb(13,13,13)",
                    borderRadius: "1rem",
                    color: "#fffef5",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                    minHeight: "320px",
                    justifyContent: "center",
                  }}
                >
                  <div className="heading-style-h4" style={{ color: "#fffef5" }}>
                    Message received.
                  </div>
                  <p className="paragraph-p1" style={{ color: "rgba(255,254,245,0.72)", margin: 0 }}>
                    Thanks for reaching out — we'll be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
                  noValidate
                >
                  {/* Row: name + email */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="contact-form-row">
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <label className="paragraph-p2" style={{ fontSize: "0.8rem", opacity: 0.6 }} htmlFor="contact-name">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        placeholder="Jane Smith"
                        style={inputStyle}
                      />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <label className="paragraph-p2" style={{ fontSize: "0.8rem", opacity: 0.6 }} htmlFor="contact-email">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        placeholder="jane@company.com"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <label className="paragraph-p2" style={{ fontSize: "0.8rem", opacity: 0.6 }} htmlFor="contact-company">
                      Company / Organisation
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      placeholder="Acme Inc."
                      style={inputStyle}
                    />
                  </div>

                  {/* Service select */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <label className="paragraph-p2" style={{ fontSize: "0.8rem", opacity: 0.6 }} htmlFor="contact-service">
                      Service of Interest
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      style={{ ...inputStyle, appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%230d0d0d' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", paddingRight: "2.5rem" }}
                    >
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <label className="paragraph-p2" style={{ fontSize: "0.8rem", opacity: 0.6 }} htmlFor="contact-message">
                      Tell us about your project *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Describe your project, goals, timeline, and budget…"
                      style={{ ...inputStyle, resize: "vertical", minHeight: "140px" }}
                    />
                  </div>

                  {/* Error */}
                  {error && (
                    <div style={{ color: "#c0392b", fontSize: "0.88rem", marginBottom: "0.5rem" }}>
                      {error}
                    </div>
                  )}

                  {/* Submit */}
                  <div style={{ paddingBottom: "4rem" }}>
                    <button
                      type="submit"
                      disabled={loading}
                      className="button-primary w-inline-block"
                      style={{ border: "none", cursor: loading ? "wait" : "pointer", opacity: loading ? 0.7 : 1 }}
                    >
                      <div className="button-text-wrapper">
                        <div className="button-text">{loading ? "Sending…" : "Send Message"}</div>
                        <div className="button-text">{loading ? "Sending…" : "Send Message"}</div>
                      </div>
                      <ButtonWithIcon src="/assets/images/arrow-white.svg" alt="Arrow right" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.85rem 1rem",
  border: "1px solid rgba(13,13,13,0.2)",
  borderRadius: "0.5rem",
  fontSize: "0.95rem",
  fontFamily: "inherit",
  color: "rgb(13,13,13)",
  background: "#fff",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.2s",
};
