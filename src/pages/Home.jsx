import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Fish,
  Sparkles,
  Calendar,
} from "lucide-react";
import { vegMenu, nonVegMenu, eventsData } from "../data/menuData";
import WebGLHeroCanvas from "../components/WebGLHeroCanvas";
import { useStaggerReveal } from "../lib/useStaggerReveal";
import "./css/home.css";

// Hand-picked dishes shown in the Home page slider
const featuredDishes = [
  nonVegMenu[0],
  vegMenu[0],
  nonVegMenu[4],
  vegMenu[5],
  nonVegMenu[7],
  vegMenu[10],
];

function Home() {
  // Tracks which 3 featured dishes are currently visible in the slider
  const [slideIndex, setSlideIndex] = useState(0);
  const heroImgRef = useRef(null);
  const [featuredRef, featuredVisible] = useStaggerReveal();
  const [aboutRef, aboutVisible] = useStaggerReveal();
  const [eventsRef, eventsVisible] = useStaggerReveal();

  const visibleCount = 3;
  const maxIndex = Math.max(0, featuredDishes.length - visibleCount);

  // Scroll-linked subtle parallax on the hero photograph (transform-only, 60fps)
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateParallax = () => {
      if (heroImgRef.current) {
        const y = Math.min(window.scrollY * 0.14, 72);
        heroImgRef.current.style.transform = `translate3d(0, ${y}px, 0) scale(1.06)`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Moves the dish slider backward (or loops to the end)
  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Moves the dish slider forward (or loops back to the start)
  const handleNext = () => {
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // Picks only the 3 dishes that should be shown right now
  const visibleDishes = featuredDishes.slice(
    slideIndex,
    slideIndex + visibleCount,
  );

  return (
    <div className="home-page">
      {/* Hero with WebGL coastal caustic overlay */}
      <section className="home-hero-wrap">
        <div className="home-hero-card">
          <img
            ref={heroImgRef}
            src="https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1600&q=85"
            alt="Chilled oysters and champagne at Coral Cove"
            fetchPriority="high"
            className="home-hero-img"
          />
          <WebGLHeroCanvas />
          <div className="home-hero-scrim" />

          <div className="home-hero-content">
            <span className="home-hero-badge">
              <Sparkles size={12} />
              <span>Coastal Culinary House</span>
            </span>

            <h1 className="home-hero-title">Coral Cove</h1>

            <p className="home-hero-subtitle">
              Coral Cove &mdash; Restaurant of bold culinary solutions.
              <br />
              Netting fresh flavours, one dish at a time.
            </p>

            <div className="home-hero-actions">
              <Link to="/veg" className="home-btn-accent">
                <Leaf size={14} />
                <span>Veg Menu (20)</span>
              </Link>
              <Link to="/nonveg" className="home-btn-glass">
                <Fish size={14} />
                <span>Non-Veg Menu (20)</span>
              </Link>
            </div>
          </div>

          <div className="home-hero-bottom">
            <div className="home-hero-line" />
            <span className="home-hero-caption">
              52 Curated Offerings &bull; Seasonal Sourcing
            </span>
            <div className="home-hero-line" />
          </div>
        </div>
      </section>

      {/* Signature Creations Carousel (12-column grid) */}
      <section ref={featuredRef} className="home-section">
        <div className="home-section-head">
          <div>
            <p className="home-eyebrow">Seasonal Selection</p>
            <h2 className="home-heading">
              Signature{" "}
              <span className="home-heading-italic">creations</span>
            </h2>
          </div>

          <div className="home-carousel-controls">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous dishes"
              className="home-circle-btn"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next dishes"
              className="home-circle-btn"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="grid-12 home-featured-grid">
          {visibleDishes.map((dish, idx) => {
            const isVeg = dish.id.startsWith("v-");
            return (
              <Link
                key={dish.id}
                to={isVeg ? "/veg" : "/nonveg"}
                style={{ "--stagger": idx }}
                className={`home-featured-card reveal-item ${featuredVisible ? "is-visible" : ""}`}
              >
                <div className="home-featured-media">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="home-featured-img"
                  />
                </div>
                <div className="home-featured-meta">
                  <div>
                    <span className="home-featured-cat">
                      {dish.category} &bull; {isVeg ? "Vegetarian" : "Non-Veg"}
                    </span>
                    <h3 className="home-featured-name">{dish.name}</h3>
                  </div>
                  <span className="home-featured-price">₹{dish.price}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* About Split (12-column grid) */}
      <section ref={aboutRef} className="home-about-band">
        <div className="home-about-inner">
          <div className="grid-12 home-about-grid">
            <div
              style={{ "--stagger": 0 }}
              className={`home-about-col-img reveal-item ${aboutVisible ? "is-visible" : ""}`}
            >
              <div className="home-about-media">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"
                  alt="Warm sunlit interior of Coral Cove restaurant"
                  loading="lazy"
                  className="home-about-img"
                />
              </div>
            </div>

            <div
              style={{ "--stagger": 2 }}
              className={`home-about-col-text reveal-item ${aboutVisible ? "is-visible" : ""}`}
            >
              <p className="home-eyebrow">Philosophy</p>
              <h2 className="home-heading">
                About{" "}
                <span className="home-heading-italic">our restaurant</span>
              </h2>
              <p className="home-about-copy">
                Freshness is paramount. Our chefs source local, seasonal harvest
                alongside sustainable fish and shellfish, ensuring
                uncompromising quality and depth of flavour. To honour diverse
                palates, our kitchen crafts an equal 20-dish botanical
                repertoire alongside 20 coastal &amp; wood-fired classics.
              </p>
              <Link to="/veg" className="home-story-btn">
                <span>Explore Menu</span>
                <ArrowUpRight size={14} className="micro-nudge" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Events (12-column grid) */}
      <section ref={eventsRef} className="home-section">
        <div className="grid-12 home-events-grid">
          <div
            style={{ "--stagger": 0 }}
            className={`home-events-intro reveal-item ${eventsVisible ? "is-visible" : ""}`}
          >
            <p className="home-eyebrow">Gatherings</p>
            <h2 className="home-heading">
              Coral Cove
              <br />
              <span className="home-heading-italic">restaurant events</span>
            </h2>
            <p className="home-events-sub">
              Intimate cellar evenings, hands-on pasta workshops, and seasonal
              chef tables hosted monthly.
            </p>
          </div>

          <div
            style={{ "--stagger": 2 }}
            className={`home-events-list reveal-item ${eventsVisible ? "is-visible" : ""}`}
          >
            {eventsData.map((ev) => (
              <div key={ev.id} className="home-event-row">
                <div className="home-event-info">
                  <div className="home-event-date">
                    <Calendar size={14} className="home-event-date-icon" />
                    <span>
                      {ev.date} &nbsp;/&nbsp; {ev.title} &nbsp;/&nbsp; {ev.price}
                    </span>
                  </div>
                  <p className="home-event-desc">{ev.description}</p>
                </div>

                <span className="home-event-price">{ev.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
