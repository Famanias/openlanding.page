"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";

export function ClearwaterClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [minDate, setMinDate] = useState("");
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const now = new Date();
    setMinDate(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    setYear(now.getFullYear());
  }, []);

  const openModal = (e?: MouseEvent) => {
    if (e) e.preventDefault();
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setSubmitted(false);
    setModalOpen(true);
    setMenuOpen(false);
  };

  const closeModal = () => {
    setModalOpen(false);
    previousFocusRef.current?.focus();
  };

  useEffect(() => {
    if (!modalOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => nameInputRef.current?.focus(), 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            "a[href],button:not([hidden]):not([disabled]),input:not([hidden]):not([disabled]),select:not([hidden]):not([disabled]),textarea:not([hidden]):not([disabled]),[tabindex]:not([tabindex=\"-1\"])",
          ),
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (!active || active === first || !modalRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !modalRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  useEffect(() => {
    if (!modalOpen || !submitted) return;
    const t = window.setTimeout(() => {
      (successRef.current ?? closeButtonRef.current)?.focus();
    }, 20);
    return () => window.clearTimeout(t);
  }, [modalOpen, submitted]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <header className="header">
        <div className="container nav">
          <a className="logo" href="#home" aria-label="Clearwater Plumbing home">
            <span className="logo-mark">≈</span> clearwater
            <span style={{ fontWeight: 500 }}>plumbing.</span>
          </a>
          <nav className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <a href="#contact" className="nav-cta" onClick={openModal}>
            Book an appointment ↗
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-content">
            <div className="eyebrow">Your neighborhood plumbing experts</div>
            <h1>
              Good people.
              <br />
              <em>Great plumbing.</em>
            </h1>
            <p>
              From the little leaks to the big emergencies, we&apos;re here to make things flow smoothly again. Friendly faces. Honest work. Every time.
            </p>
            <div className="buttons">
              <button type="button" className="btn btn-primary" onClick={openModal}>
                Book an appointment <span>↗</span>
              </button>
              <a className="btn btn-outline" href="#services">
                Explore our services ↓
              </a>
            </div>
          </div>
          <div className="container hero-bottom">
            <div className="hero-trust">
              <div>
                <strong>24/7</strong>Emergency support
              </div>
              <div>
                <strong>5.0 ★</strong>Happy customers*
              </div>
            </div>
            <div className="scroll-hint">Scroll to explore ↓</div>
          </div>
        </section>

        <section className="intro" id="about">
          <div className="container intro-grid">
            <div className="reveal">
              <div className="kicker">A better kind of service</div>
              <h2>
                Plumbing problems?
                <br />
                We&apos;ve got you.
              </h2>
              <p>
                We believe a great service visit should feel simple from start to finish. That means clear communication, respectful technicians, and solutions that last. No surprises. Just dependable help when you need it.
              </p>
              <div className="statline">
                <div>
                  <strong>10+</strong>
                  <span>Years of know-how*</span>
                </div>
                <div>
                  <strong>1,000+</strong>
                  <span>Homes helped*</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Commitment to care</span>
                </div>
              </div>
            </div>
            <div className="intro-visual reveal" role="img" aria-label="Technician at work">
              <div className="floating-note">
                <span>●</span> The right fix, the first time.
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">What we do best</div>
                <h2>
                  Every pipe.
                  <br />
                  Every problem.
                </h2>
              </div>
              <p>Big job or small fix, we bring the same care and attention to every home we visit.</p>
            </div>
            <div className="service-grid">
              <article className="service-card reveal">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13Z" />
                    <path d="M8.5 16a3.5 3.5 0 0 0 3.5 3.5" />
                  </svg>
                </div>
                <h3>Leak detection &amp; repair</h3>
                <p>Find the source fast and stop the drip before it becomes a bigger problem.</p>
                <a href="#contact" onClick={openModal}>Book service ↗</a>
              </article>

              <article className="service-card reveal">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 1 9 9" />
                    <path d="M6 12a6 6 0 1 1 6 6" />
                    <path d="M9 12a3 3 0 1 1 3 3" />
                  </svg>
                </div>
                <h3>Drain cleaning</h3>
                <p>Clogged sinks, slow drains, and stubborn blockages handled with care.</p>
                <a href="#contact" onClick={openModal}>Book service ↗</a>
              </article>

              <article className="service-card reveal">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 3c-4 4 4 5 0 9M12 3c-4 4 4 5 0 9M17 3c-4 4 4 5 0 9" />
                    <path d="M4 16h16M6 20h12" />
                  </svg>
                </div>
                <h3>Water heaters</h3>
                <p>Reliable hot water with expert repairs, maintenance, and installations.</p>
                <a href="#contact" onClick={openModal}>Book service ↗</a>
              </article>

              <article className="service-card reveal">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 6a5 5 0 0 0-6 6l-5 5a2 2 0 0 0 3 3l5-5a5 5 0 0 0 6-6l-3 3-3-3 3-3Z" />
                  </svg>
                </div>
                <h3>Fixture installation</h3>
                <p>Fresh faucets, sinks, toilets, and upgrades installed properly.</p>
                <a href="#contact" onClick={openModal}>Book service ↗</a>
              </article>

              <article className="service-card reveal">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7" />
                  </svg>
                </div>
                <h3>Pipe replacement</h3>
                <p>Thoughtful solutions for aging pipes and persistent plumbing issues.</p>
                <a href="#contact" onClick={openModal}>Book service ↗</a>
              </article>

              <article className="service-card reveal">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z" />
                  </svg>
                </div>
                <h3>Emergency plumbing</h3>
                <p>When plumbing can&apos;t wait, count on a team that takes urgency seriously.</p>
                <a href="#contact" onClick={openModal}>Book service ↗</a>
              </article>
            </div>
          </div>
        </section>

        <section className="why">
          <div className="container why-grid">
            <div className="reveal">
              <div className="kicker">The Clearwater difference</div>
              <h2>
                We show up.
                <br />
                We care.
                <br />
                We get it done.
              </h2>
              <p>Real people, real solutions, and the peace of mind that comes from knowing your home is in good hands.</p>
              <button type="button" className="btn btn-primary" onClick={openModal}>
                Let&apos;s get it fixed ↗
              </button>
            </div>
            <div className="why-points reveal">
              <div className="why-point">
                <b>01</b>
                <div>
                  <strong>Friendly, skilled professionals</strong>
                  <p>Respectful service from people who know their craft.</p>
                </div>
              </div>
              <div className="why-point">
                <b>02</b>
                <div>
                  <strong>Clear, upfront communication</strong>
                  <p>We explain the work before we begin.</p>
                </div>
              </div>
              <div className="why-point">
                <b>03</b>
                <div>
                  <strong>Solutions built to last</strong>
                  <p>We focus on fixing the cause, not just the symptom.</p>
                </div>
              </div>
              <div className="why-point">
                <b>04</b>
                <div>
                  <strong>Your home, treated with care</strong>
                  <p>Clean, considerate work from arrival to cleanup.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials" id="reviews">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">Kind words, happy homes</div>
                <h2>
                  Good work speaks
                  <br />
                  for itself.
                </h2>
              </div>
              <p>A few examples of what great customer experiences can sound like.</p>
            </div>
            <div className="quote-grid">
              <article className="quote reveal">
                <div className="stars">★★★★★</div>
                <blockquote>“They arrived on time, explained everything clearly, and left the place spotless. Such a relief!”</blockquote>
                <strong>Sarah M.</strong>
                <small>Sample customer testimonial</small>
              </article>
              <article className="quote reveal">
                <div className="stars">★★★★★</div>
                <blockquote>“A stressful leak turned into a surprisingly easy experience. Friendly, professional, and thorough.”</blockquote>
                <strong>Daniel R.</strong>
                <small>Sample customer testimonial</small>
              </article>
              <article className="quote reveal">
                <div className="stars">★★★★★</div>
                <blockquote>“It felt like working with a neighbor who really knows what they&apos;re doing. Couldn&apos;t ask for more.”</blockquote>
                <strong>Jessica T.</strong>
                <small>Sample customer testimonial</small>
              </article>
            </div>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="container reveal">
            <div className="kicker">Let&apos;s make it right</div>
            <h2>
              Ready to put your
              <br />
              plumbing worries
              <br />
              behind you?
            </h2>
            <p>Tell us what&apos;s going on. We&apos;ll help you take the next step toward a smoother-running home.</p>
            <button type="button" className="btn btn-primary" onClick={openModal}>
              Book an appointment ↗
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a className="logo" href="#home">
                <span className="logo-mark">≈</span> clearwater
                <span style={{ fontWeight: 500 }}>plumbing.</span>
              </a>
              <p>Reliable repairs. Friendly faces. Plumbing service that feels like a breath of fresh air.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <a href="#about">About us</a>
              <a href="#services">Our services</a>
              <a href="#reviews">Reviews</a>
              <a href="#contact">Contact</a>
            </div>
            <div>
              <h4>Get in touch</h4>
              <a href="mailto:info@clearwaterplumbing.example">info@clearwaterplumbing.example</a>
              <a href="tel:+12025550147">(202) 555-0147</a>
              <a href="#contact" onClick={openModal}>Book an appointment ↗</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {year} Clearwater Plumbing. Demo template.</span>
            <span>*Illustrative statistics, testimonials, and contact information. Not a real business.</span>
          </div>
        </div>
      </footer>

      <div
        ref={modalRef}
        className={`modal${modalOpen ? " open" : ""}`}
        id="bookingModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bookingTitle"
        aria-hidden={!modalOpen}
        onClick={(e) => {
          if (e.target === modalRef.current) closeModal();
        }}
      >
        <div className="modal-panel">
          <button ref={closeButtonRef} type="button" className="close" id="closeModal" aria-label="Close booking form" onClick={closeModal}>
            ×
          </button>
          <div className="kicker">Let&apos;s get started</div>
          <h2 id="bookingTitle">Book an appointment</h2>
          <p>Tell us a little about your plumbing needs. This is a demo form and won&apos;t send a real booking.</p>

          {!submitted ? (
            <form id="bookingForm" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input ref={nameInputRef} id="name" name="name" required autoComplete="name" placeholder="Your name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="Your phone" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="email">Email address</label>
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
              </div>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="service">Service needed</label>
                  <select id="service" name="service" required defaultValue="">
                    <option value="">Select service</option>
                    <option>Leak repair</option>
                    <option>Drain cleaning</option>
                    <option>Water heater</option>
                    <option>Fixture installation</option>
                    <option>Pipe replacement</option>
                    <option>Emergency plumbing</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="date">Preferred date</label>
                  <input id="date" name="date" type="date" required min={minDate} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="details">Tell us more (optional)</label>
                <textarea id="details" name="details" rows={3} placeholder="What's happening?" />
              </div>
              <button type="submit" className="btn btn-dark">
                Request appointment ↗
              </button>
              <div className="notice">Demo only. No data is transmitted or stored.</div>
            </form>
          ) : (
            <div ref={successRef} tabIndex={-1} className="success" id="bookingSuccess" role="status">
              ✓ Your demo appointment request is complete! In a real site, this would connect to a booking service.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
