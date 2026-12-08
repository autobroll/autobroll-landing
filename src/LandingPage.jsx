import { useCallback, useEffect, useRef, useState } from "react";
import AmbientBackground from "./components/AmbientBackground";
import PremiumNavbar from "./components/PremiumNavbar";
import VideoCard from "./components/VideoCard";
import { DirectorArt, WorkflowArt } from "./components/ImmersiveVisuals";
import EnterpriseEarlyAccessDialog from "./components/EnterpriseEarlyAccessDialog";
import "./styles/premium-landing.css";
import "./styles/enterprise.css";
import {
  APP_URL,
  HERO_POSTER_URL,
  HERO_VIDEO_URL,
  enterprisePlan,
  facelessPanels,
  faqs,
  galleryCards,
  navLinks,
  pricingPlans,
  proofMetrics,
  testimonials,
  trustPlaceholders,
  videoCamSteps,
} from "./data/landingContent";

const CONTACT_EMAIL = "contact@autobroll.info";
const SHOW_TRUST_STRIP = false;
const SHOW_SOCIAL_PROOF_SECTIONS = false;

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 6l4 4-4 4" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 10 4 4 8-9" />
    </svg>
  );
}

function SectionIntro({ eyebrow, title, text, align = "left", aside }) {
  return (
    <div className={`section-intro section-intro--${align}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {text ? <p>{text}</p> : aside}
    </div>
  );
}

function HeroPreview() {
  const videoRef = useRef(null);
  const allowAutoplay = useRef(true);
  const manuallyStarted = useRef(false);
  const playbackAttempt = useRef(0);
  const [playback, setPlayback] = useState("paused");

  const playPreview = useCallback((fromButton = false) => {
    const video = videoRef.current;
    if (!video) return;
    if (fromButton) {
      allowAutoplay.current = true;
      manuallyStarted.current = true;
      setPlayback("loading");
    }

    const attempt = ++playbackAttempt.current;
    video.muted = true;
    if (!video.hasAttribute("src")) video.src = HERO_VIDEO_URL;
    else if (video.error) video.load();

    // Keep play() in the button's click handler when Safari requires a gesture.
    video.play().catch((error) => {
      if (attempt !== playbackAttempt.current) return;
      if (error.name === "AbortError") {
        setPlayback("paused");
        return;
      }
      allowAutoplay.current = false;
      setPlayback(!fromButton && error.name === "NotAllowedError" ? "paused" : "error");
    });
  }, []);

  const pausePreview = useCallback(() => {
    playbackAttempt.current++;
    videoRef.current?.pause();
    setPlayback((current) => current === "error" ? current : "paused");
  }, []);

  // Play only while visible, pause in background tabs and for reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const minimumVisibleRatio = 0.2;
    let isVisible = false;
    let playbackFrame = 0;

    const syncPlayback = () => {
      cancelAnimationFrame(playbackFrame);
      const shouldPlay = isVisible && !document.hidden && allowAutoplay.current
        && (!mediaQuery.matches || manuallyStarted.current);
      if (!shouldPlay) {
        if (!video.paused) pausePreview();
        return;
      }
      playbackFrame = requestAnimationFrame(() => {
        if (allowAutoplay.current && video.paused) playPreview();
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.intersectionRatio >= minimumVisibleRatio;
      syncPlayback();
    }, { threshold: minimumVisibleRatio });
    observer.observe(video);

    mediaQuery.addEventListener?.("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      playbackAttempt.current++;
      cancelAnimationFrame(playbackFrame);
      observer.disconnect();
      mediaQuery.removeEventListener?.("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [pausePreview, playPreview]);

  const isPlaying = playback === "playing";
  const isLoading = playback === "loading";
  const showPause = isPlaying || isLoading;
  const playbackLabel = {
    playing: "Pause preview",
    loading: "Cancel loading preview",
    paused: "Play preview",
    error: "Retry preview",
  }[playback];

  const togglePlayback = () => {
    if (showPause) {
      allowAutoplay.current = false;
      pausePreview();
    } else {
      playPreview(true);
    }
  };

  return (
    <div className="hero-preview-stage hero-product-stage" data-moving={isPlaying}>
      <div className="hero-preview-glow" aria-hidden="true" />

      <div className="hero-product" aria-label="Autobroll Punch Text workspace in action">
        <div className="hero-product__chrome" aria-hidden="true">
          <div className="window-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="hero-product__url" data-no-translate>app.autobroll.io</span>
          <span className="preview-status"><i /> Live in the studio</span>
        </div>

        <div className="hero-product__screen">
          <video
            id="hero-preview-video"
            ref={videoRef}
            poster={HERO_POSTER_URL}
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            disableRemotePlayback
            onPlaying={(event) => {
              if (!event.currentTarget.paused) setPlayback("playing");
            }}
            onPause={(event) => {
              if (event.currentTarget.paused) setPlayback((current) => current === "error" ? current : "paused");
            }}
            onError={(event) => {
              if (!event.currentTarget.error) return;
              playbackAttempt.current++;
              allowAutoplay.current = false;
              setPlayback("error");
            }}
            aria-label="Applying a premium Punch Text caption style in one click inside Autobroll"
          />
          <button
            type="button"
            className={`hero-product__playback${isPlaying ? " hero-product__playback--corner" : ""}`}
            aria-label={playbackLabel}
            aria-controls="hero-preview-video"
            onClick={togglePlayback}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {showPause ? <path d="M8 5h3v14H8zM14 5h3v14h-3z" /> : <path d="M8 5v14l11-7z" />}
            </svg>
          </button>
          {(isLoading || playback === "error") && (
            <p className="hero-product__playback-status" role="status">
              {isLoading ? "Loading preview…" : "The preview couldn’t load. Try again."}
            </p>
          )}
        </div>
      </div>

      <div className="hero-chip hero-chip--punch" aria-hidden="true">
        <i />
        <div>
          <span>Punch Text</span>
          <strong>Liquid Glow applied</strong>
        </div>
      </div>
      <div className="hero-chip hero-chip--sfx" aria-hidden="true">
        <span className="mini-wave">
          {[10, 18, 26, 14, 22, 9, 16].map((height, bar) => (
            <i key={bar} style={{ "--height": `${height}px`, "--bar": bar }} />
          ))}
        </span>
        <div>
          <span>Sound FX</span>
          <strong>Auto-synced</strong>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section
      className={`hero-section hero-section--product${SHOW_TRUST_STRIP ? "" : " hero-section--trust-hidden"}`}
      id="top"
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">
        <div className="hero-kicker"><i /> Your video editor won’t like this.</div>
        <h1 id="hero-title">
          AI editing that{" "}<span className="text-gradient">doesn’t look like AI.</span>
        </h1>
        <p className="hero-copy__lead">
          Premium captions, B-roll, sound FX and motion design in one click.
          Built by a working video editor, used on real client projects.
        </p>
        <div className="hero-actions">
          <a href={APP_URL} className="button button--primary button--large">
            Start creating <ArrowIcon />
          </a>
          <a href="#showcase" className="button button--ghost button--large">
            Watch Autobroll work
          </a>
        </div>
        <div className="hero-reassurance" aria-label="Product benefits">
          <span><CheckIcon /> Start free</span>
          <span><CheckIcon /> No After Effects needed</span>
          <span><CheckIcon /> Full creative control</span>
        </div>
      </div>

      <HeroPreview />
    </section>
  );
}

function CraftStrip() {
  const items = [
    { title: "Built by a working video editor", text: "8 years of motion design and post-production behind every style." },
    { title: "Used on real client projects", text: "Every feature is tested on paid edits for demanding clients." },
    { title: "AI that doesn’t look like AI", text: "Hand-tuned easing, motion blur, textures and clean masking." },
  ];
  return (
    <section className="craft-strip" aria-label="Why Autobroll looks premium">
      {items.map((item) => (
        <div className="craft-strip__item" key={item.title}>
          <i aria-hidden="true" />
          <div>
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Customer proof placeholders">
      <p>Trusted by fast-moving creators and teams</p>
      <div className="trust-logos">
        {trustPlaceholders.map((logo) => <span key={logo}>{logo}</span>)}
      </div>
      <small>Logo placeholders</small>
    </section>
  );
}

const RAIL_SPEED = 38; // px per second for the automatic drift
const RAIL_STEP_DURATION = 750; // ms for an arrow-click glide
const RAIL_ARROW_PAUSE = 4000; // ms the rail stays still after an arrow click

function ShowcaseRail({ cards }) {
  const railRef = useRef(null);
  const trackRef = useRef(null);
  const stepRef = useRef(null);
  const loopItems = [...cards, ...cards];

  useEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!rail || !track) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let position = track.scrollLeft;
    let isVisible = false;
    let isDragging = false;
    let holdUntil = 0;
    let glide = null; // { from, to, start }
    let dragMoved = false;
    let startX = 0;
    let startScroll = 0;

    // Width of one full set of cards: the loop point.
    const loopWidth = () => {
      const items = track.children;
      if (items.length <= cards.length) return 0;
      return items[cards.length].offsetLeft - items[0].offsetLeft;
    };
    const normalize = (value) => {
      const half = loopWidth();
      if (!half) return value;
      return ((value % half) + half) % half;
    };
    const apply = (value) => {
      position = normalize(value);
      track.scrollLeft = position;
    };
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const shouldDrift = () => isVisible && !reduceMotion.matches;
    const scheduleFrame = () => {
      if (!frame && !document.hidden && (glide || shouldDrift())) frame = requestAnimationFrame(tick);
    };

    const tick = (now) => {
      frame = 0;
      if (document.hidden || (!glide && !shouldDrift())) {
        last = 0;
        return;
      }
      const dt = last ? Math.min(now - last, 64) / 1000 : 0;
      last = now;

      if (isDragging) {
        position = track.scrollLeft;
      } else if (glide) {
        // Arrow glide is driven here (not by native smooth scroll) so the loop never jitters.
        const t = Math.min((now - glide.start) / RAIL_STEP_DURATION, 1);
        const value = glide.from + (glide.to - glide.from) * ease(t);
        track.scrollLeft = normalize(value);
        position = track.scrollLeft;
        if (t >= 1) {
          glide = null;
          holdUntil = now + RAIL_ARROW_PAUSE;
        }
      } else if (now < holdUntil) {
        position = track.scrollLeft;
      } else {
        apply(position + RAIL_SPEED * dt);
      }
      scheduleFrame();
    };

    stepRef.current = (direction) => {
      const step = track.clientWidth * 0.7;
      const now = performance.now();
      if (glide) {
        const t = Math.min((now - glide.start) / RAIL_STEP_DURATION, 1);
        const current = glide.from + (glide.to - glide.from) * ease(t);
        glide = { from: current, to: glide.to + direction * step, start: now };
      } else {
        glide = { from: track.scrollLeft, to: track.scrollLeft + direction * step, start: now };
      }
      scheduleFrame();
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      scheduleFrame();
    }, { threshold: 0.05 });
    observer.observe(rail);

    // Touch swipes (mobile) briefly stop the drift so it doesn't fight the finger.
    const onTouch = () => { holdUntil = performance.now() + 2500; };
    // Manual scrolling (swipe, trackpad) keeps the loop seamless in both directions.
    const onScroll = () => {
      if (glide || isDragging) return;
      const half = loopWidth();
      if (!half) return;
      if (track.scrollLeft >= half) track.scrollLeft -= half;
      else if (track.scrollLeft <= 0) track.scrollLeft += half;
    };

    // Click-and-drag for mouse users.
    const onDown = (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      isDragging = true;
      glide = null;
      dragMoved = false;
      startX = event.clientX;
      startScroll = track.scrollLeft;
    };
    const onMove = (event) => {
      if (!isDragging) return;
      const delta = event.clientX - startX;
      if (!dragMoved && Math.abs(delta) > 6) {
        dragMoved = true;
        track.classList.add("is-dragging");
        track.setPointerCapture?.(event.pointerId);
      }
      if (dragMoved) {
        const half = loopWidth();
        let next = startScroll - delta;
        if (half && next >= half) { next -= half; startScroll -= half; }
        if (half && next <= 0) { next += half; startScroll += half; }
        track.scrollLeft = next;
      }
    };
    const onUp = () => {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove("is-dragging");
      position = track.scrollLeft;
    };
    const onClick = (event) => {
      if (dragMoved) {
        event.preventDefault();
        event.stopPropagation();
        dragMoved = false;
      }
    };

    track.addEventListener("touchstart", onTouch, { passive: true });
    track.addEventListener("touchend", onTouch, { passive: true });
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onUp);
    track.addEventListener("pointercancel", onUp);
    track.addEventListener("click", onClick, true);
    reduceMotion.addEventListener?.("change", scheduleFrame);
    document.addEventListener("visibilitychange", scheduleFrame);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduceMotion.removeEventListener?.("change", scheduleFrame);
      document.removeEventListener("visibilitychange", scheduleFrame);
      stepRef.current = null;
      track.removeEventListener("touchstart", onTouch);
      track.removeEventListener("touchend", onTouch);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
      track.removeEventListener("pointercancel", onUp);
      track.removeEventListener("click", onClick, true);
    };
  }, [cards.length]);

  const scrollByPage = (direction) => stepRef.current?.(direction);

  return (
    <div className="showcase-rail" ref={railRef} aria-label="Autobroll showcase gallery">
      <div className="showcase-rail__track" ref={trackRef} tabIndex={0} aria-label="Before and after examples, scroll horizontally">
        {loopItems.map((card, index) => (
          <div
            className="showcase-rail__item"
            key={`${card.id}-${index}`}
            aria-hidden={index >= cards.length ? "true" : undefined}
          >
            <VideoCard card={card} index={index} />
          </div>
        ))}
      </div>
      <div className="showcase-rail__controls">
        <span className="showcase-rail__hint">Drag or swipe to explore</span>
        <div className="showcase-rail__buttons">
          <button type="button" className="rail-button" aria-label="Previous examples" onClick={() => scrollByPage(-1)}>
            <ArrowIcon />
          </button>
          <button type="button" className="rail-button rail-button--next" aria-label="Next examples" onClick={() => scrollByPage(1)}>
            <ArrowIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

function ShowcaseSection() {
  return (
    <section className="landing-section showcase-section" id="showcase" aria-labelledby="showcase-title">
      <SectionIntro
        eyebrow="Real transformations"
        title={<span id="showcase-title">The difference should speak for itself.</span>}
        text="Same footage. A completely different feeling. See what happens when every caption, cut and visual works together."
      />
      <ShowcaseRail cards={galleryCards} />
    </section>
  );
}

const PROCESS_EYEBROWS = ["Captions & Punch Text", "B-roll & motion", "Review & export"];

function ProcessSection() {
  return (
    <section className="landing-section" id="how-it-works" aria-labelledby="process-title">
      <SectionIntro
        eyebrow="How it works"
        title={<span id="process-title">From upload to export in three focused steps.</span>}
        text="A clear workflow keeps the first edit fast and the final decisions yours."
      />

      <div className="process-list">
        {videoCamSteps.map((step, index) => (
          <article className="process-card" key={step.id}>
            <div className="process-card__media">
              <img src={step.imageUrl} alt="" loading="lazy" decoding="async" />
              <span>Step {step.step}</span>
            </div>
            <div className="process-card__copy">
              <span className="process-card__number">0{index + 1}</span>
              <div>
                <span className="eyebrow">{PROCESS_EYEBROWS[index] || step.eyebrow}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CreationModes() {
  return (
    <section className="landing-section modes-section" aria-labelledby="modes-title">
      <SectionIntro
        eyebrow="Two creation modes"
        title={<span id="modes-title">Use your footage—or start with only an idea.</span>}
      />

      <div className="mode-grid">
        <article className="mode-card">
          <img src={videoCamSteps[1].imageUrl} alt="Autobroll VideoCam editing workspace" loading="lazy" />
          <div className="mode-card__shade" />
          <div className="mode-card__content">
            <span className="mode-index">01</span>
            <span className="eyebrow">VideoCam</span>
            <h3>Upgrade footage you already have.</h3>
            <p>Start with your recording, then build captions, visuals and motion around the story.</p>
          </div>
        </article>
        <article className="mode-card">
          <img src={facelessPanels[0].imageUrl} alt="Autobroll Faceless creation workspace" loading="lazy" />
          <div className="mode-card__shade" />
          <div className="mode-card__content">
            <span className="mode-index">02</span>
            <span className="eyebrow">Faceless</span>
            <h3>Create without stepping on camera.</h3>
            <p>Shape voice-led ideas into structured, visual-first videos from the Faceless studio.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function KineticDirectorSection() {
  return (
    <section
      className={`kinetic-section${SHOW_TRUST_STRIP ? "" : " kinetic-section--trust-hidden"}`}
      id="features"
      aria-labelledby="kinetic-title"
    >
      <div className="kinetic-section__copy">
        <span className="eyebrow">The AI Director</span>
        <h2 id="kinetic-title">It sees the story <span className="text-gradient">before it builds the edit.</span></h2>
        <p>
          Autobroll follows the context, rhythm and important moments in your
          footage—then turns that understanding into purposeful editing choices.
        </p>
        <a href="#how-it-works" className="button button--ghost">
          See how it works <ArrowIcon />
        </a>
      </div>

      <DirectorArt />
    </section>
  );
}

function BreathingWorkflowSection() {
  return (
    <section className="breathing-section" aria-labelledby="breathing-title">
      <div className="breathing-section__copy">
        <span className="eyebrow">Autobroll in motion</span>
        <h2 id="breathing-title">One upload.<br /><span className="text-gradient">Every creative layer moves with it.</span></h2>
        <p>Captions, visuals, sound and motion. Beautifully orchestrated around your story.</p>
      </div>

      <WorkflowArt />
    </section>
  );
}

function ProofSection() {
  return (
    <section className="landing-section proof-section" id="results" aria-labelledby="proof-title">
      <div className="proof-heading">
        <span className="eyebrow">Proof at a glance</span>
        <h2 id="proof-title">Replace these placeholders with your strongest verified numbers.</h2>
        <p>This block is ready for real product or customer data before launch.</p>
      </div>
      <div className="metric-grid">
        {proofMetrics.map((metric) => (
          <div className="metric-card" key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="landing-section" aria-labelledby="testimonials-title">
      <SectionIntro
        eyebrow="Customer stories"
        title={<span id="testimonials-title">Let real creators close the trust gap.</span>}
        text="These cards are intentionally written as placeholders. Replace them with verified customer quotes and outcomes."
      />
      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <article className="testimonial-card" key={testimonial.name}>
            <div className="testimonial-card__label">Testimonial placeholder</div>
            <blockquote>“{testimonial.quote}”</blockquote>
            <div className="testimonial-card__person">
              <span className="avatar-placeholder" aria-hidden="true">+</span>
              <div><strong>{testimonial.name}</strong><span>{testimonial.role}</span></div>
              <small>{testimonial.result}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PricingSection() {
  const [isEnterpriseOpen, setIsEnterpriseOpen] = useState(false);

  return (
    <section className="landing-section pricing-section" id="pricing" aria-labelledby="pricing-title">
      <SectionIntro
        eyebrow="Simple pricing"
        title={<span id="pricing-title">Start free. Scale when you’re ready.</span>}
        text="Choose the monthly video capacity that fits your workflow."
        align="center"
      />
      <div className="pricing-grid pricing-grid--enterprise">
        {pricingPlans.map((plan) => (
          <article className={`pricing-card${plan.featured ? " pricing-card--featured" : ""}${plan.name === "Starter" || plan.name === "Pro" ? " pricing-card--paid" : ""}`} key={plan.name}>
            {plan.badge ? <span className="pricing-badge">{plan.badge}</span> : null}
            <span className="eyebrow">{plan.name}</span>
            <p className="pricing-card__description">{plan.description}</p>
            <div className="pricing-card__price"><strong>{plan.price}</strong><span>{plan.suffix}</span></div>
            <ul>
              {plan.features.map((feature) => <li key={feature}><CheckIcon /> {feature}</li>)}
            </ul>
            <a href={plan.href || APP_URL} className={`button ${plan.featured ? "button--primary" : "button--ghost"}`}>
              {plan.cta} <ArrowIcon />
            </a>
          </article>
        ))}
        <article className="pricing-card pricing-card--enterprise">
          <span className="enterprise-invitation-badge">By invitation</span>
          <span className="enterprise-wordmark">
            <img src="/enterprise-wordmark.png" alt="Enterprise" width="1920" height="1080" loading="lazy" decoding="async" />
          </span>
          <p className="pricing-card__description">{enterprisePlan.description}</p>
          <div className="pricing-card__price pricing-card__price--contact"><strong>{enterprisePlan.price}</strong><span>{enterprisePlan.suffix}</span></div>
          <ul>
            {enterprisePlan.features.map((feature) => <li key={feature}><CheckIcon /> {feature}</li>)}
          </ul>
          <button type="button" className="button button--ghost" aria-haspopup="dialog" onClick={() => setIsEnterpriseOpen(true)}>
            {enterprisePlan.cta} <ArrowIcon />
          </button>
        </article>
      </div>
      <EnterpriseEarlyAccessDialog isOpen={isEnterpriseOpen} onClose={() => setIsEnterpriseOpen(false)} />
    </section>
  );
}

function FAQSection() {
  return (
    <section className="landing-section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-heading">
        <span className="eyebrow">Questions, answered</span>
        <h2 id="faq-title">Everything you need before your first edit.</h2>
        <p>Still have a question? <a href={`mailto:${CONTACT_EMAIL}`}>Talk to us directly.</a></p>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <details key={faq.question} open={index === 0}>
            <summary><span>{faq.question}</span><i aria-hidden="true" /></summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="final-cta__glow" aria-hidden="true" />
      <span className="eyebrow">Your next edit starts here</span>
      <h2 id="final-cta-title">Create fast.<br /><span className="text-gradient">Look premium.</span></h2>
      <p>Move from raw material to polished, publish-ready content in one focused workflow.</p>
      <div className="hero-actions hero-actions--centered">
        <a href={APP_URL} className="button button--primary button--large">Start creating <ArrowIcon /></a>
        <a href={`mailto:${CONTACT_EMAIL}`} className="button button--ghost button--large">Talk to us</a>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer" id="legal-placeholder">
      <div className="site-footer__brand">
        <strong>Autobroll</strong>
        <p>AI-assisted video editing for premium content.</p>
      </div>
      <div className="site-footer__links">
        <div><span>Product</span><a href="#features">Features</a><a href="/ai-b-roll-generator">AI B-Roll Generator</a><a href="/automatic-captions">Premium Captions</a><a href="/faceless-video-editor">Faceless Video Editor</a><a href="/ai-video-editor-for-agencies">For Agencies</a><a href="#showcase">Showcase</a><a href="#pricing">Pricing</a></div>
        <div><span>Company</span><a href={`mailto:${CONTACT_EMAIL}`}>Contact</a><a href="#faq">FAQ</a></div>
        <div><span>Legal</span><a href="#legal-placeholder">Privacy</a><a href="#legal-placeholder">Terms</a></div>
      </div>
      <div className="site-footer__bottom">
        <span>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Autobroll. All rights reserved.</span>
        <span>Built for creators, editors and teams.</span>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const targets = page.querySelectorAll(".section-intro, .craft-strip__item, .showcase-rail, .process-card, .mode-card, .pricing-card, .faq-heading, .kinetic-section__copy, .breathing-section__copy");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const { target, isIntersecting, boundingClientRect, rootBounds } = entry;
        if (!isIntersecting && rootBounds && boundingClientRect.top >= rootBounds.bottom) {
          target.classList.add("reveal-on-scroll");
        } else {
          if (target.classList.contains("reveal-on-scroll")) target.classList.add("is-revealed");
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("reveal-on-scroll", "is-revealed"));
    };
  }, []);

  return (
    <div className="page-shell premium-landing" ref={pageRef}>
      <AmbientBackground />
      <PremiumNavbar links={navLinks} />
      <main className="page-content">
        <HeroSection />
        <CraftStrip />
        {SHOW_TRUST_STRIP && <TrustStrip />}
        <KineticDirectorSection />
        <ShowcaseSection />
        <ProcessSection />
        <CreationModes />
        {SHOW_SOCIAL_PROOF_SECTIONS ? (
          <>
            <ProofSection />
            <TestimonialsSection />
          </>
        ) : (
          <BreathingWorkflowSection />
        )}
        <PricingSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
