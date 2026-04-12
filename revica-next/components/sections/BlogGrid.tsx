// @ts-nocheck
"use client";
import { useRef, useState, useEffect } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateSpinners } from "@/lib/sectionAnimations";

const ARTICLES = [
  {
    id: 1,
    image: "/assets/images/blog-img-01.webp",
    alt: "Side profile of a man walking past blurred vibrant lights, conveying urban energy and dynamism.",
    category: "Technology",
    date: "January 2, 2025",
    title: "How AI Is Reshaping Web Development in 2025",
    excerpt:
      "From co-pilots to full generative pipelines, artificial intelligence is rewriting how agencies and engineers ship products.",
    readTime: "6 min read",
  },
  {
    id: 2,
    image: "/assets/images/blog-img-02.webp",
    alt: "Red pizza box mockup on a white surface featuring bold modern typography.",
    category: "Development",
    date: "January 9, 2025",
    title: "Building Mobile Apps That Create Iconic Brand Stories",
    excerpt:
      "The best mobile experiences don't just function — they communicate a brand's personality at every tap.",
    readTime: "5 min read",
  },
  {
    id: 3,
    image: "/assets/images/blog-img-03.webp",
    alt: "Abstract blurred image with an orange stripe — conveying anonymity and modern aesthetic.",
    category: "AI & Design",
    date: "January 7, 2025",
    title: "UI/UX Principles That Drive Engagement & Retention",
    excerpt:
      "Good design reduces friction. Great design makes users forget there was ever friction to begin with.",
    readTime: "7 min read",
  },
  {
    id: 4,
    image: "/assets/images/blog-img-01.webp",
    alt: "Abstract urban motion blur representing speed and progress.",
    category: "Design",
    date: "February 3, 2025",
    title: "The Future of Design Systems at Scale",
    excerpt:
      "Component libraries are table stakes. The next frontier is semantic design tokens and cross-platform consistency.",
    readTime: "8 min read",
  },
  {
    id: 5,
    image: "/assets/images/blog-img-02.webp",
    alt: "Minimalist product mockup with clean typographic layout.",
    category: "Development",
    date: "February 14, 2025",
    title: "Why TypeScript Is Winning the Frontend Wars",
    excerpt:
      "Beyond autocomplete: how type safety is reshaping architecture decisions and team velocity in modern frontend projects.",
    readTime: "5 min read",
  },
  {
    id: 6,
    image: "/assets/images/blog-img-03.webp",
    alt: "Moody abstract portrait representing identity and strategy.",
    category: "AI & Design",
    date: "February 20, 2025",
    title: "Crafting Brands That Last: A Strategic Guide",
    excerpt:
      "Strategy before aesthetics. Understanding how durable brand identities are built on research, not just taste.",
    readTime: "9 min read",
  },
];

const CATEGORIES = ["All", "Technology", "Development", "Design", "AI & Design"];

export default function BlogGrid() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [mounted, setMounted] = useState(false);

  const visible = activeCategory === "All"
    ? ARTICLES
    : ARTICLES.filter((a) => a.category === activeCategory);

  // Fade the grid in on initial mount
  useEffect(() => { setMounted(true); }, []);

  useGSAP(() => {
    const root = rootRef.current;
    animateSpinners(root);
  }, { scope: rootRef });

  // Animate cards whenever the visible set changes
  useEffect(() => {
    if (!rootRef.current) return;
    const cards = rootRef.current.querySelectorAll(".blog-page-card");
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.09 }
    );
  }, [activeCategory]);

  return (
    <section ref={rootRef} className="blog-page-grid-section">
      <div className="container page-vertical-padding">

        {/* ── Filter bar ── */}
        <div
          className="blog-filter-bar"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginBottom: "var(--_spacing---spacing--spacing-9xl, 4rem)",
            paddingBottom: "var(--_spacing---spacing--spacing-6xl, 2.5rem)",
            borderBottom: "1px solid var(--border-colors--border-color-01, rgba(255,254,245,0.12))",
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "0.55rem 1.25rem",
                borderRadius: "999px",
                border: "1px solid",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.04em",
                transition: "background 0.22s, color 0.22s, border-color 0.22s",
                background: activeCategory === cat ? "#fffef5" : "transparent",
                color: activeCategory === cat ? "#0d0d0d" : "rgba(255,254,245,0.6)",
                borderColor: activeCategory === cat
                  ? "#fffef5"
                  : "rgba(255,254,245,0.2)",
              }}
            >
              {cat}
            </button>
          ))}

          {/* Count pill */}
          <span
            style={{
              marginLeft: "auto",
              alignSelf: "center",
              fontSize: "0.8rem",
              color: "rgba(255,254,245,0.4)",
              letterSpacing: "0.05em",
            }}
          >
            {visible.length} article{visible.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* ── Cards grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(1.5rem, 3vw, 2.5rem)",
          }}
        >
          {visible.map((article) => (
            <a
              key={article.id}
              href="#"
              aria-label={`Read: ${article.title}`}
              className="blog-page-card w-inline-block"
              style={{
                display: "flex",
                flexDirection: "column",
                textDecoration: "none",
              }}
            >
              {/* Image */}
              <div
                className="blog-card-image-block"
                style={{ overflow: "hidden", borderRadius: "4px", marginBottom: "1.5rem" }}
              >
                <img
                  src={article.image}
                  alt={article.alt}
                  loading="lazy"
                  className="blog-card-image"
                  width={424}
                  height={280}
                  style={{
                    width: "100%",
                    height: "clamp(200px, 28vw, 300px)",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>

              {/* Meta */}
              <div
                className="blog-card-info-block"
                style={{ color: "rgb(103,103,103)", marginBottom: "0.75rem" }}
              >
                <div className="paragraph-p3">{article.category}</div>
                <div
                  className="blog-card-devider-block"
                  style={{ backgroundColor: "rgb(103,103,103)" }}
                />
                <div className="paragraph-p3">{article.date}</div>
                <div
                  className="blog-card-devider-block"
                  style={{ backgroundColor: "rgb(103,103,103)" }}
                />
                <div className="paragraph-p3">{article.readTime}</div>
              </div>

              {/* Title */}
              <div className="blog-card-title-block" style={{ marginBottom: "0.9rem" }}>
                <h3 className="heading-style-h6">{article.title}</h3>
              </div>

              {/* Excerpt */}
              <p
                className="paragraph-p3"
                style={{
                  color: "rgba(255,254,245,0.55)",
                  margin: 0,
                  flexGrow: 1,
                  lineHeight: 1.65,
                }}
              >
                {article.excerpt}
              </p>

              {/* Read more link */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginTop: "1.25rem",
                  color: "#fffef5",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                }}
              >
                Read Article
                <img
                  src="/assets/images/arrow-white.svg"
                  alt=""
                  style={{ width: "14px", height: "14px" }}
                />
              </div>
            </a>
          ))}
        </div>

        {/* ── Empty state ── */}
        {visible.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "6rem 0",
              color: "rgba(255,254,245,0.35)",
            }}
          >
            <p className="heading-style-h5" style={{ margin: "0 0 0.5rem" }}>
              Nothing here yet
            </p>
            <p className="paragraph-p2">
              No articles in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
