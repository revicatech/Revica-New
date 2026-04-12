// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateSpinners } from "@/lib/sectionAnimations";

export default function Reviews() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateSpinners(root);

    // Block #13 — review section entrance
    const reviewWrap = root.querySelector(".review-content-wrapper");
    if (reviewWrap) {
      gsap.fromTo(reviewWrap, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.75, ease: "power3.out",
        scrollTrigger: { trigger: reviewWrap, start: "top 85%", toggleActions: "play none none none" },
      });
    }

    // Block #13 — auto-advance slider with GSAP crossfade
    const reviewSlider = root.querySelector(".review-card-slider");
    if (reviewSlider) {
      const slides   = reviewSlider.querySelectorAll(".w-slide");
      const dotsWrap = reviewSlider.querySelector(".w-slider-nav");
      if (!slides.length) return;

      gsap.set(slides, { opacity: 0, x: 0 });
      gsap.set(slides[0], { opacity: 1 });
      let activeSl = 0;

      const goTo = (idx) => {
        gsap.to(slides[activeSl], { opacity: 0, x: -28, duration: 0.4, ease: "power2.in" });
        activeSl = idx;
        gsap.fromTo(slides[activeSl], { opacity: 0, x: 28 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" });
        if (dotsWrap) {
          dotsWrap.querySelectorAll(".w-slider-dot").forEach((d, i) =>
            d.classList.toggle("w-active", i === activeSl)
          );
        }
      };

      const intervalId = setInterval(() => goTo((activeSl + 1) % slides.length), 4000);
      return () => clearInterval(intervalId);
    }
  }, { scope: rootRef });

  return (
                <section className="review" ref={rootRef}>
                    <div className="container">
                        <div className="page-vertical-padding">
                            <div className="section-padding-large">
                                <div className="review-content-wrapper">
                                    <div className="review-top-block">
                                        <div className="caption"><img loading="lazy"
                                                src="assets/images/caption-icon.svg"
                                                alt="Caption Icon" className="caption-icon uf-spin"
                                                 />
                                            <div className="paragraph-p2">Testimonial</div>
                                        </div>
                                        <div className="review-title-block section-title-animation"
                                            aria-label="What Our Client Say?">
                                            <h2>
                                                <SplitLetters text="What Our Client" /> <span className="italic-text">
                                                    <SplitLetters text="Say?" />
                                                </span>
                                            </h2>
                                        </div>
                                    </div>
                                    <div className="review-card-block">
                                        <div data-delay="4000" data-animation="slide" className="review-card-slider w-slider"
                                            data-autoplay="false" data-easing="ease" data-hide-arrows="false"
                                            data-disable-swipe="false" data-autoplay-limit="0" data-nav-spacing="3"
                                            data-duration="500" data-infinite="true" role="region" aria-label="carousel">
                                            <div className="review-card-mask w-slider-mask" id="w-slider-mask-0">
                                                <div className="review-card-slide w-slide" aria-label="1 of 5" role="group"
                                                    style={{transition: 'all', transform: 'translateX(0px)', opacity: 1}}>
                                                    <div className="review-card">
                                                        <div className="reviewer-info-block">
                                                            <div className="reviewer-image-block"><img
                                                                    src="assets/images/review-portrait-01.png"
                                                                    loading="lazy"
                                                                    alt="Smiling middle-aged man with graying hair and beard wearing a black blazer and light blue shirt."
                                                                    className="reviewer-image" /></div>
                                                            <div className="deviewer-details-block">
                                                                <div className="reviewer-name">Andrea Drew</div>
                                                                <div className="reviewer-designation">COO, Zeflin</div>
                                                            </div>
                                                        </div>
                                                        <div className="reviewer-content-block">
                                                            <div className="heading-style-h6">“Working with Revica was in like
                                                                watching a complex puzzle solve itself elegantly. They
                                                                didn’t just design our brand they architect emotional
                                                                language that’s &nbsp;our audience intuitive understands.
                                                                Our customer an engagement didn't just grow it began to feel
                                                                like in that a conversation.”</div>
                                                        </div>
                                                        <div className="review-rating-block">
                                                            <div className="review-rating-star-icon-block"><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px" /></div>
                                                            <div className="review-rating-number">
                                                                <div>5.0/5.0</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="review-card-slide w-slide" aria-label="2 of 5" role="group"
                                                    aria-hidden="true"
                                                    style={{transition: 'all', transform: 'translateX(0px)', opacity: 1}}>
                                                    <div className="review-card" aria-hidden="true">
                                                        <div className="review-card-video-block" aria-hidden="true">
                                                            <div data-poster-url="assets/video/review-video-3-poster.jpg"
                                                                data-video-urls="assets/video/review-video-3.mp4,assets/video/review-video-3.webm"
                                                                data-autoplay="true" data-loop="true" data-wf-ignore="true"
                                                                className="background-video w-background-video w-background-video-atom"
                                                                aria-hidden="true"><video
                                                                    id="da91bcb6-165b-5a37-d9ce-f3dd516536ae-video"
                                                                    autoplay="" loop=""
                                                                    style={{backgroundImage: 'url(&quot'}}
                                                                    muted="" playsinline="" data-wf-ignore="true"
                                                                    data-object-fit="cover" aria-hidden="true">
                                                                    <source
                                                                        src="assets/video/review-video-3.mp4"
                                                                        data-wf-ignore="true" aria-hidden="true" />
                                                                    <source
                                                                        src="assets/video/review-video-3.webm"
                                                                        data-wf-ignore="true" aria-hidden="true" />
                                                                </video>
                                                                <div aria-live="polite" aria-hidden="true"><button
                                                                        type="button" data-w-bg-video-control="true"
                                                                        aria-controls="da91bcb6-165b-5a37-d9ce-f3dd516536ae-video"
                                                                        className="w-backgroundvideo-backgroundvideoplaypausebutton play-pause-button w-background-video--control"
                                                                        tabIndex="-1" aria-hidden="true"><span
                                                                            aria-hidden="true"><img
                                                                                src="assets/images/pause-icon.svg"
                                                                                loading="lazy" alt="Pause video"
                                                                                className="icon-16px"
                                                                                aria-hidden="true" /></span></button></div>
                                                            </div>
                                                        </div>
                                                        <div className="review-rating-block" aria-hidden="true">
                                                            <div className="review-rating-star-icon-block" aria-hidden="true">
                                                                <img src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /></div>
                                                            <div className="review-rating-number" aria-hidden="true">
                                                                <div aria-hidden="true">5.0/5.0</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="review-card-slide w-slide" aria-label="3 of 5" role="group"
                                                    aria-hidden="true"
                                                    style={{transition: 'all', transform: 'translateX(0px)', opacity: 1}}>
                                                    <div className="review-card" aria-hidden="true">
                                                        <div className="reviewer-info-block" aria-hidden="true">
                                                            <div className="reviewer-image-block" aria-hidden="true"><img
                                                                    src="assets/images/review-portrait-02.png"
                                                                    loading="lazy"
                                                                    alt="Smiling middle-aged man with dark hair and beard wearing a dark blazer and gray shirt with arms crossed."
                                                                    className="reviewer-image" aria-hidden="true" /></div>
                                                            <div className="deviewer-details-block" aria-hidden="true">
                                                                <div className="reviewer-name" aria-hidden="true">David Maxon
                                                                </div>
                                                                <div className="reviewer-designation" aria-hidden="true">CEO,
                                                                    Olenest</div>
                                                            </div>
                                                        </div>
                                                        <div className="reviewer-content-block" aria-hidden="true">
                                                            <div className="heading-style-h6" aria-hidden="true">“Partnering
                                                                with Revica felt less like hiring an agency and more
                                                                like discovering a translator for our vision. They shaped
                                                                our ideas into a brand voice that people instantly connected
                                                                with. What changed most wasn’t just our look — it was how
                                                                naturally our audience began responding.”</div>
                                                        </div>
                                                        <div className="review-rating-block" aria-hidden="true">
                                                            <div className="review-rating-star-icon-block" aria-hidden="true">
                                                                <img src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /></div>
                                                            <div className="review-rating-number" aria-hidden="true">
                                                                <div aria-hidden="true">5.0/5.0</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="review-card-slide w-slide" aria-label="4 of 5" role="group"
                                                    aria-hidden="true"
                                                    style={{transition: 'all', transform: 'translateX(0px)', opacity: 1}}>
                                                    <div className="review-card" aria-hidden="true">
                                                        <div className="review-card-video-block" aria-hidden="true">
                                                            <div data-poster-url="assets/video/testimonial-2-poster.jpg"
                                                                data-video-urls="assets/video/testimonial-2.mp4,assets/video/testimonial-2.webm"
                                                                data-autoplay="true" data-loop="true" data-wf-ignore="true"
                                                                className="background-video w-background-video w-background-video-atom"
                                                                aria-hidden="true"><video
                                                                    id="31a2f90d-a601-dc25-e2f7-0cf656feb4e9-video"
                                                                    autoplay="" loop=""
                                                                    style={{backgroundImage: 'url(&quot'}}
                                                                    muted="" playsinline="" data-wf-ignore="true"
                                                                    data-object-fit="cover" aria-hidden="true">
                                                                    <source
                                                                        src="assets/video/testimonial-2.mp4"
                                                                        data-wf-ignore="true" aria-hidden="true" />
                                                                    <source
                                                                        src="assets/video/testimonial-2.webm"
                                                                        data-wf-ignore="true" aria-hidden="true" />
                                                                </video>
                                                                <div aria-live="polite" aria-hidden="true"><button
                                                                        type="button" data-w-bg-video-control="true"
                                                                        aria-controls="31a2f90d-a601-dc25-e2f7-0cf656feb4e9-video"
                                                                        className="w-backgroundvideo-backgroundvideoplaypausebutton play-pause-button w-background-video--control"
                                                                        tabIndex="-1" aria-hidden="true"><span
                                                                            aria-hidden="true"><img
                                                                                src="assets/images/pause-icon.svg"
                                                                                loading="lazy" alt="Pause video"
                                                                                className="icon-16px"
                                                                                aria-hidden="true" /></span></button></div>
                                                            </div>
                                                        </div>
                                                        <div className="review-rating-block" aria-hidden="true">
                                                            <div className="review-rating-star-icon-block" aria-hidden="true">
                                                                <img src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /></div>
                                                            <div className="review-rating-number" aria-hidden="true">
                                                                <div aria-hidden="true">5.0/5.0</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="review-card-slide w-slide" aria-label="5 of 5" role="group"
                                                    aria-hidden="true"
                                                    style={{transition: 'all', transform: 'translateX(0px)', opacity: 1}}>
                                                    <div className="review-card" aria-hidden="true">
                                                        <div className="reviewer-info-block" aria-hidden="true">
                                                            <div className="reviewer-image-block" aria-hidden="true"><img
                                                                    src="assets/images/review-portrait-03.png"
                                                                    loading="lazy"
                                                                    alt="Man with short dark hair and beard wearing a dark blazer gesturing while speaking."
                                                                    className="reviewer-image" aria-hidden="true" /></div>
                                                            <div className="deviewer-details-block" aria-hidden="true">
                                                                <div className="reviewer-name" aria-hidden="true">James Carton
                                                                </div>
                                                                <div className="reviewer-designation" aria-hidden="true">CEO,
                                                                    Mexiro</div>
                                                            </div>
                                                        </div>
                                                        <div className="reviewer-content-block" aria-hidden="true">
                                                            <div className="heading-style-h6" aria-hidden="true">“Revica didn’t
                                                                simply build our identity, they uncovered it. Every visual
                                                                and message felt intentional, as if our brand finally
                                                                learned how to speak clearly. Engagement stopped feeling
                                                                like numbers on a screen and started feeling like real human
                                                                connection.”</div>
                                                        </div>
                                                        <div className="review-rating-block" aria-hidden="true">
                                                            <div className="review-rating-star-icon-block" aria-hidden="true">
                                                                <img src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /><img
                                                                    src="assets/images/rating-star-icon.svg"
                                                                    loading="lazy" alt="Star icon" className="icon-20px"
                                                                    aria-hidden="true" /></div>
                                                            <div className="review-rating-number" aria-hidden="true">
                                                                <div aria-hidden="true">5.0/5.0</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div aria-live="off" aria-atomic="true" className="w-slider-aria-label"
                                                    data-wf-ignore=""></div>
                                            </div>
                                            <div className="review-arrow left w-slider-arrow-left" role="button" tabIndex="0"
                                                aria-controls="w-slider-mask-0" aria-label="previous slide"
                                                style={{backgroundColor: 'rgb(255, 254, 245)'}}><img
                                                    src="assets/images/arrow-left-white.svg"
                                                    loading="lazy" alt="arrow left" className="review-arrow-icon hover-icon"
                                                    style={{display: 'none'}} /><img
                                                    src="assets/images/arrow-left-black.svg"
                                                    loading="lazy" alt="arrow left" className="review-arrow-icon default-icon"
                                                    style={{display: 'block'}} /></div>
                                            <div className="review-arrow right w-slider-arrow-right" role="button" tabIndex="0"
                                                aria-controls="w-slider-mask-0" aria-label="next slide"
                                                style={{backgroundColor: 'rgb(255, 254, 245)'}}><img
                                                    src="assets/images/arrow-black.svg"
                                                    loading="lazy" alt="arrow right" className="review-arrow-icon default-icon"
                                                    style={{display: 'block'}} /><img
                                                    src="assets/images/arrow-white.svg"
                                                    loading="lazy" alt="Arrow right" className="review-arrow-icon hover-icon"
                                                    style={{display: 'none'}} /></div>
                                            <div className="slide-nav w-slider-nav w-round w-num">
                                                <div className="w-slider-dot w-active" data-wf-ignore=""
                                                    aria-label="Show slide 1 of 5" aria-pressed="true" role="button"
                                                    tabIndex="0" style={{marginLeft: '3px', marginRight: '3px'}}>1</div>
                                                <div className="w-slider-dot" data-wf-ignore="" aria-label="Show slide 2 of 5"
                                                    aria-pressed="false" role="button" tabIndex="-1"
                                                    style={{marginLeft: '3px', marginRight: '3px'}}>2</div>
                                                <div className="w-slider-dot" data-wf-ignore="" aria-label="Show slide 3 of 5"
                                                    aria-pressed="false" role="button" tabIndex="-1"
                                                    style={{marginLeft: '3px', marginRight: '3px'}}>3</div>
                                                <div className="w-slider-dot" data-wf-ignore="" aria-label="Show slide 4 of 5"
                                                    aria-pressed="false" role="button" tabIndex="-1"
                                                    style={{marginLeft: '3px', marginRight: '3px'}}>4</div>
                                                <div className="w-slider-dot" data-wf-ignore="" aria-label="Show slide 5 of 5"
                                                    aria-pressed="false" role="button" tabIndex="-1"
                                                    style={{marginLeft: '3px', marginRight: '3px'}}>5</div>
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
