// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateTopBlock, animateButtonIcons, animateSpinners } from "@/lib/sectionAnimations";
import type { BlogPost } from "@/lib/types";

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return iso;
  }
}

export default function HomeBlog({ articles = [] }: { articles?: BlogPost[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const items = articles.slice(0, 3);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateTopBlock(root, ".home-blog-top-block");
    animateButtonIcons(root);
    animateSpinners(root);

    // Block #15 — blog cards stagger fade + slide
    const blogCards = root.querySelectorAll(".blog-card");
    if (blogCards.length) {
      gsap.fromTo(blogCards, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.13,
        scrollTrigger: {
          trigger: blogCards[0].closest(".blog-cards-block") || blogCards[0],
          start: "top 86%", toggleActions: "play none none none",
        },
      });
      // Blog card image zoom on hover
      blogCards.forEach((card) => {
        const img = card.querySelector(".blog-card-image");
        if (!img) return;
        card.addEventListener("mouseenter", () => gsap.to(img, { scale: 1.07, duration: 0.5, ease: "power2.out" }));
        card.addEventListener("mouseleave", () => gsap.to(img, { scale: 1,    duration: 0.5, ease: "power2.out" }));
      });
    }
  }, { scope: rootRef });

  return (
                <section id="blog" className="home-blog" ref={rootRef}>
                    <div className="container">
                        <div className="page-vertical-padding">
                            <div className="section-padding-large">
                                <div className="home-blog-content-wrapper">
                                    <div className="home-blog-top-block">
                                        <div className="blog-title-block">
                                            <div className="caption"><img loading="lazy"
                                                    src="assets/images/caption-icon.svg"
                                                    alt="Caption Icon" className="caption-icon uf-spin"
                                                     />
                                                <div className="paragraph-p2">Blog &amp; Articles</div>
                                            </div>
                                            <h2 className="section-title-animation" aria-label="Our Latest Articles">
                                                <SplitLetters text="Our Latest" /> <span className="italic-text">
                                                    <SplitLetters text="Articles" />
                                                </span>
                                            </h2>
                                        </div>
                                        <div className="blog-cta-block"><a
                                                href="#"
                                                className="button-secondary w-inline-block">
                                                <div className="button-text-wrapper">
                                                    <div className="button-text" aria-label="View All Articles">
                                                        <SplitLetters text="View All Articles" />
                                                    </div>
                                                    <div className="button-text" aria-label="View All Articles">
                                                        <SplitLetters text="View All Articles" />
                                                    </div>
                                                </div>
                                                <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                                            </a></div>
                                    </div>
                                    <div className="blog-cards-block">
                                        <div className="blog-collection-list-wrapper w-dyn-list">
                                            <div role="list" className="blog-collection-list w-dyn-items">
                                                {items.map((article) => (
                                                <div key={article._id} role="listitem" className="blog-collection-item w-dyn-item"><a
                                                        aria-label={`Read: ${article.title}`}
                                                        href={`/blog/${article.slug}`}
                                                        className="blog-card w-inline-block"
                                                        style={{opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d'}}>
                                                        <div className="blog-card-image-block"><img
                                                                src={article.image}
                                                                loading="lazy"
                                                                alt={article.alt || article.title}
                                                                className="blog-card-image"
                                                                style={{transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d'}}
                                                                width="424" height="280" /></div>
                                                        <div className="blog-card-bottom-block">
                                                            <div className="blog-card-info-block"
                                                                style={{color: 'rgb(103, 103, 103)'}}>
                                                                <div className="paragraph-p3">{article.category}</div>
                                                                <div className="blog-card-devider-block"
                                                                    style={{backgroundColor: 'rgb(103, 103, 103)'}}></div>
                                                                <div className="paragraph-p3">{formatDate(article.date)}</div>
                                                            </div>
                                                            <div className="blog-card-title-block">
                                                                <h3 className="heading-style-h6">{article.title}</h3>
                                                            </div>
                                                        </div>
                                                    </a></div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
  );
}
