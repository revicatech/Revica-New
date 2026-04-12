// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateSpinners } from "@/lib/sectionAnimations";

const TEAM = [
  {
    name: "Marcus Reid",
    role: "Founder & CEO",
    image: "/assets/images/review-portrait-01.png",
    bio: "Architect of Revica's vision. Marcus brings 12 years of product and engineering leadership from scale-ups and Fortune 500 companies across three continents.",
  },
  {
    name: "Lena Voss",
    role: "Head of Design",
    image: "/assets/images/review-portrait-02.png",
    bio: "Lena shapes how Revica's work looks and feels. With a background in brand identity and interaction design, she ensures every product is as beautiful as it is usable.",
  },
  {
    name: "James Carton",
    role: "Head of Engineering",
    image: "/assets/images/review-portrait-03.png",
    bio: "James leads our engineering practice with a relentless focus on performance, scalability, and code quality. He has shipped products used by millions across web and mobile.",
  },
  {
    name: "Sara Okonkwo",
    role: "Head of AI & Data",
    image: "/assets/images/review-portrait-01.png",
    bio: "Sara drives Revica's AI capability. From intelligent automation to custom model integrations, she turns cutting-edge research into production-ready systems for clients.",
  },
];

export default function AboutTeam() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateSpinners(root);

    const cards = root.querySelectorAll(".about-team-card");
    if (cards.length) {
      gsap.fromTo(cards, { opacity: 0, y: 60 }, {
        opacity: 1, y: 0, duration: 0.75, ease: "power3.out", stagger: 0.14,
        scrollTrigger: { trigger: cards[0].parentElement, start: "top 85%", toggleActions: "play none none none" },
      });
    }
  }, { scope: rootRef });

  return (
    <section id="team" className="about-team" ref={rootRef}>
      <div className="container">
        <div className="page-vertical-padding">
          <div className="section-padding-large">
            {/* Top block */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
                          flexWrap: "wrap", gap: "2rem", marginBottom: "4rem" }}>
              <div className="caption">
                <img loading="lazy" src="/assets/images/caption-icon.svg" alt="Caption Icon"
                  className="caption-icon uf-spin" />
                <div className="paragraph-p2">The People</div>
              </div>
              <div className="section-title-animation" aria-label="Meet the Team" style={{ overflow: "hidden" }}>
                <h2 style={{ margin: 0 }}>
                  <SplitLetters text="Meet the" />{" "}
                  <span className="italic-text"><SplitLetters text="Team" /></span>
                </h2>
              </div>
            </div>

            {/* Team grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem" }}>
              {TEAM.map((member) => (
                <div key={member.name} className="about-team-card"
                  style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div style={{ overflow: "hidden", borderRadius: "2px", aspectRatio: "3/4", background: "#1a1a1a" }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block",
                               transition: "transform 0.6s ease" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
                    />
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between",
                                  gap: "0.5rem", marginBottom: "0.5rem" }}>
                      <div className="heading-style-h6" style={{ margin: 0 }}>{member.name}</div>
                      <div className="paragraph-p2" style={{ color: "rgba(13,13,13,0.5)", whiteSpace: "nowrap" }}>
                        {member.role}
                      </div>
                    </div>
                    <p className="paragraph-p2" style={{ color: "rgba(13,13,13,0.65)", margin: 0 }}>
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
