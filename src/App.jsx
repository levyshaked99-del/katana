import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { label: "Signal", href: "#top" },
  { label: "Temperature", href: "#temperature" },
  { label: "Fire Menu", href: "#fire-menu" },
  { label: "Ritual", href: "#ritual" },
  { label: "Nocturne", href: "#nocturne" },
  { label: "Access", href: "#access" },
];

const fireMenu = [
  {
    number: "01",
    title: "Binchotan Ribeye",
    copy: "A5 heat, black garlic tare, electric citrus smoke.",
    heat: "980°",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "02",
    title: "Neon Toro",
    copy: "Bluefin, yuzu plasma, blade-cut wasabi, cold steel service.",
    heat: "Raw",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "03",
    title: "Ember Udon",
    copy: "Charred dashi, smoked yolk, scallion ash, midnight broth.",
    heat: "Burn",
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "04",
    title: "Shibuya Coal Prawns",
    copy: "Sake flame, chile lacquer, lime metal, black sesame dust.",
    heat: "Flash",
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1200&q=90",
  },
];

const signalCards = [
  {
    title: "Charcoal breath",
    meta: "Binchotan smoke / primal heat",
    copy: "White charcoal, slow oxygen, fat hitting coal like a warning flare.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1400&q=92",
  },
  {
    title: "Blade precision",
    meta: "Steel rhythm / exact cuts",
    copy: "Every motion is measured: knife, board, flame, silence, impact.",
    image:
      "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1400&q=92",
  },
  {
    title: "Neon hunger",
    meta: "Tokyo after dark / electric appetite",
    copy: "Seafood, chrome reflections and night-market voltage under black glass.",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1400&q=92",
  },
];

const ritualFrames = [
  {
    title: "Ignition",
    copy: "The room darkens. Coals wake under red voltage.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Blade",
    copy: "Steel hits the board. Every cut becomes percussion.",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Smoke",
    copy: "Smoke rolls through the counter like a Tokyo alley.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Impact",
    copy: "Fire blooms across the pass, then disappears.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Afterglow",
    copy: "A final spark stays behind the eyes.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=90",
  },
];

const galleryImages = [
  {
    title: "Wagyu Voltage",
    image:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1400&q=92",
  },
  {
    title: "Toro Signal",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1400&q=92",
  },
  {
    title: "Coal Broth",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=92",
  },
];

function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const moveCursor = (event) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.45,
        ease: "power3.out",
      });
      gsap.to(dot, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.08,
        ease: "power2.out",
      });
    };

    const enter = (event) => {
      const target = event.target.closest("[data-cursor]");
      if (!target) return;
      setLabel(target.getAttribute("data-cursor") || "ENTER");
      cursor?.classList.add("cursor-active");
    };
    const leave = (event) => {
      const target = event.target.closest("[data-cursor]");
      if (!target || target.contains(event.relatedTarget)) return;
      setLabel("");
      cursor?.classList.remove("cursor-active");
    };

    window.addEventListener("pointermove", moveCursor);
    document.addEventListener("pointerover", enter);
    document.addEventListener("pointerout", leave);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", enter);
      document.removeEventListener("pointerout", leave);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={cursorRef}>
        <span>{label}</span>
      </div>
    </>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className={`katana-nav fixed left-0 right-0 top-0 z-50 w-full ${scrolled ? "katana-nav-scrolled" : ""}`}
        initial={{ opacity: 0, y: -28, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="katana-nav-hud" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="katana-nav-inner mx-auto flex h-[90px] max-w-[1600px] items-center justify-between">
          <a href="#top" className="brand" data-cursor="SCAN" aria-label="KATANA home">
            <span className="brand-mark" aria-hidden="true">
              <i className="brand-blade brand-blade-one" />
              <i className="brand-blade brand-blade-two" />
              <i className="brand-core" />
            </span>
            <span className="brand-copy">
              <strong>KATANA</strong>
              <small>TOKYO FIRE KITCHEN</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a href={item.href} key={item.label} data-cursor="SCAN">
                {item.label}
              </a>
            ))}
          </nav>

          <a className="nav-ticket" href="#access" data-cursor="ENTER">
            <span>Book Fire</span>
          </a>

          <button
            className="mobile-control"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            data-cursor="ENTER"
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav-panel"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-nav-grid" aria-hidden="true" />
            <p>Tokyo control panel online</p>
            <nav aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <motion.a
                  href={item.href}
                  key={item.label}
                  onClick={closeMenu}
                  data-cursor="SCAN"
                  initial={{ opacity: 0, x: -42, skewX: -8 }}
                  animate={{ opacity: 1, x: 0, skewX: 0 }}
                  transition={{
                    delay: 0.16 + index * 0.07,
                    duration: 0.62,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <motion.a
              className="mobile-nav-cta"
              href="#access"
              onClick={closeMenu}
              data-cursor="ENTER"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.66, duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            >
              Book Fire
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function SignalSection() {
  return (
    <section className="signal-section" id="top" aria-label="KATANA opening statement">
      <div className="scanlines" aria-hidden="true" />
      <div className="smoke smoke-one" aria-hidden="true" />
      <div className="smoke smoke-two" aria-hidden="true" />
      <div className="hero-embers" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hidden-combustion" aria-hidden="true">
        <span>It is</span>
        <span>Controlled</span>
        <span>Combustion</span>
      </div>
      <div className="signal-copy">
        <p className="section-kicker glitch-text" data-text="TOKYO FIRE KITCHEN">
          Tokyo Fire Kitchen
        </p>
        <h2>
          <span className="headline-small">This is not</span>
          <span className="headline-dinner">Dinner.</span>
        </h2>
        <p className="ritual-line">Tokyo fire rituals.</p>
        <p className="opening-copy">
          A Japanese fire ritual engineered from binchotan charcoal, steel,
          smoke and Tokyo nightlife.
        </p>
        <div className="hero-actions signal-actions">
          <a href="#temperature" className="button-primary" data-cursor="ENTER">
            Enter the Fire
          </a>
          <a href="#ritual" className="button-secondary" data-cursor="VIEW">
            Watch the Ritual
          </a>
        </div>
      </div>
      <div className="signal-stack">
        {signalCards.map((card) => (
          <div className="signal-card" key={card.title} data-cursor="VIEW">
            <img src={card.image} alt={`${card.title} food detail`} />
            <div className="signal-card-content">
              <small>{card.meta}</small>
              <span>{card.title}</span>
              <p>{card.copy}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="scroll-signal">
        <span />
        Scroll to ignite
      </div>
    </section>
  );
}

function FractureWordmark() {
  return (
    <section className="fracture-section" aria-label="KATANA wordmark fracture animation">
      <div className="fracture-pin">
        <p className="section-kicker">Signature Scroll</p>
        <div className="fracture-word" aria-label="KATANA">
          {"KATANA".split("").map((letter, index) => (
            <span className="fracture-letter" key={`${letter}-${index}`}>
              {letter}
            </span>
          ))}
        </div>
        <p className="fracture-caption">Scroll until the blade breaks. Keep scrolling until it reforms.</p>
      </div>
    </section>
  );
}

function TemperatureSection() {
  return (
    <section className="temperature-section" id="temperature">
      <div className="flame-layer flame-layer-one" aria-hidden="true" />
      <div className="flame-layer flame-layer-two" aria-hidden="true" />
      <div className="temperature-content">
        <p className="section-kicker">Fire Temperature</p>
        <h2>Heat is the interface.</h2>
        <div className="temperature-meter" aria-label="Animated heat progression">
          <div className="temperature-fill" />
          <div className="temperature-readout">
            <span className="temperature-value">1200°C</span>
            <span>Binchotan peak burn</span>
          </div>
        </div>
        <div className="heat-stages">
          <span>Cold steel</span>
          <span>Ember wake</span>
          <span>White flame</span>
          <span>Service impact</span>
        </div>
      </div>
    </section>
  );
}

function FireMenu() {
  return (
    <section className="fire-menu-section" id="fire-menu">
      <div className="section-heading">
        <p className="section-kicker">Heat Index</p>
        <h2>Menu as weapon system.</h2>
      </div>
      <div className="fire-grid">
        {fireMenu.map((item) => (
          <article className="fire-card" key={item.title} data-cursor="OPEN">
            <div className="fire-card-image">
              <img src={item.image} alt={`${item.title} cinematic dish`} />
            </div>
            <div className="hover-preview">
              <img src={item.image} alt="" />
            </div>
            <span>{item.number}</span>
            <strong>{item.heat}</strong>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function RitualSection() {
  return (
    <section className="ritual-section" id="ritual">
      <div className="ritual-pin">
        <div className="ritual-text">
          <p className="section-kicker">Scroll Ritual</p>
          <h2>Five cuts through fire.</h2>
        </div>
        <div className="ritual-track">
          {ritualFrames.map((frame, index) => (
            <article className="ritual-frame" key={frame.title}>
              <img src={frame.image} alt={`${frame.title} food ritual`} />
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{frame.title}</h3>
              <p>{frame.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NocturneGallery() {
  return (
    <section className="nocturne-section" id="nocturne">
      <div className="section-heading">
        <p className="section-kicker">Nocturne Files</p>
        <h2>Images reveal like surveillance leaks.</h2>
      </div>
      <div className="gallery-grid">
        {galleryImages.map((item) => (
          <figure className="reveal-image" key={item.title} data-cursor="VIEW">
            <img src={item.image} alt={`${item.title} atmosphere`} />
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function ReserveSeatSection() {
  return (
    <section className="reserve-seat-section" id="reserve" aria-label="Reserve your seat">
      <div className="reserve-seat-glow" aria-hidden="true" />
      <div className="reserve-seat-ember" aria-hidden="true" />
      <div className="reserve-seat-inner">
        <h2 className="reserve-seat-headline">Reserve your seat.</h2>
        <p className="reserve-seat-subhead">
          A fire ritual engineered from smoke, steel and precision.
        </p>
        <a href="#access" className="button-primary reserve-seat-cta" data-cursor="ENTER">
          Book Fire
        </a>
      </div>
    </section>
  );
}

function AccessSection() {
  return (
    <section className="access-section" id="access">
      <div className="access-panel">
        <p className="section-kicker">Access Protocol</p>
        <h2>Reserve the counter before the signal disappears.</h2>
        <form onSubmit={(event) => event.preventDefault()}>
          <label>
            <span>Name</span>
            <input type="text" placeholder="Alias or legal name" />
          </label>
          <label>
            <span>Night</span>
            <input type="text" placeholder="Friday 22:30" />
          </label>
          <label>
            <span>Transmission</span>
            <input type="email" placeholder="you@neon.city" />
          </label>
          <button data-cursor="SEND">Request Access</button>
        </form>
      </div>
    </section>
  );
}

function App() {
  const appRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    document.documentElement.classList.toggle("is-mobile", isMobile);

    if (reduceMotion) return () => {
      document.documentElement.classList.remove("is-mobile");
    };

    const context = gsap.context(() => {
      gsap.from(".signal-copy h2, .ritual-line, .opening-copy, .signal-actions, .scroll-signal", {
        y: 28,
        opacity: 0,
        stagger: 0.16,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.25,
      });

      if (!isMobile) {
        gsap.to(".hidden-combustion", {
          yPercent: 16,
          opacity: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: ".signal-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".signal-section .smoke", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: ".signal-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const fractureOffsets = [
        { x: "-12vw", y: "-8vh", rotate: -12 },
        { x: "-5vw", y: "7vh", rotate: 8 },
        { x: "1.5vw", y: "-7vh", rotate: -6 },
        { x: "6vw", y: "6vh", rotate: 8 },
        { x: "11vw", y: "-5vh", rotate: -8 },
        { x: "15vw", y: "7vh", rotate: 12 },
      ];
      const fractureDriftOffsets = [
        { x: "-3vw", y: "-2vh", rotate: -3 },
        { x: "-1.2vw", y: "1.8vh", rotate: 2 },
        { x: "0.4vw", y: "-1.7vh", rotate: -1.5 },
        { x: "1.5vw", y: "1.5vh", rotate: 2 },
        { x: "2.7vw", y: "-1.2vh", rotate: -2 },
        { x: "3.6vw", y: "1.8vh", rotate: 3 },
      ];
      const fractureSettleOffsets = [
        { x: "-9.6vw", y: "-6.4vh", rotate: -9 },
        { x: "-4vw", y: "5.6vh", rotate: 6 },
        { x: "1.2vw", y: "-5.6vh", rotate: -4.5 },
        { x: "4.8vw", y: "4.8vh", rotate: 6 },
        { x: "8.8vw", y: "-4vh", rotate: -6 },
        { x: "12vw", y: "5.6vh", rotate: 9 },
      ];

      if (isMobile) {
        gsap.set(".fracture-letter", { clearProps: "transform,filter,color,textShadow" });
        gsap.from(".fracture-word", {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".fracture-section",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      } else {
        const fractureTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".fracture-section",
            start: "top top",
            end: "+=3300",
            scrub: 2,
            pin: ".fracture-pin",
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        fractureTimeline
          .to(".fracture-letter", {
            x: (index) => fractureDriftOffsets[index].x,
            y: (index) => fractureDriftOffsets[index].y,
            rotate: (index) => fractureDriftOffsets[index].rotate,
            color: "#f4eee4",
            textShadow: "0 0 26px rgba(255, 122, 0, 0.28)",
            filter: "blur(0.2px)",
            stagger: {
              each: 0.06,
              from: "center",
            },
            duration: 1.2,
            ease: "sine.inOut",
          })
          .to(".fracture-letter", {
            x: (index) => fractureOffsets[index].x,
            y: (index) => fractureOffsets[index].y,
            rotate: (index) => fractureOffsets[index].rotate,
            color: (index) => (index % 2 === 0 ? "#ff3b16" : "#00e5ff"),
            textShadow: "0 0 30px rgba(255, 59, 22, 0.72)",
            filter: "blur(0.8px)",
            stagger: {
              each: 0.055,
              from: "center",
            },
            duration: 1.8,
            ease: "sine.inOut",
          })
          .to(".fracture-letter", {
            x: (index) => fractureSettleOffsets[index].x,
            y: (index) => fractureSettleOffsets[index].y,
            rotate: (index) => fractureSettleOffsets[index].rotate,
            filter: "blur(0.35px)",
            stagger: {
              each: 0.04,
              from: "edges",
            },
            duration: 0.9,
            ease: "sine.inOut",
          })
          .to(".fracture-letter", {
            x: 0,
            y: 0,
            rotate: 0,
            color: "#f4eee4",
            textShadow: "0 0 46px rgba(255, 122, 0, 0.42)",
            filter: "blur(0px)",
            stagger: {
              each: 0.065,
              from: "edges",
            },
            duration: 2,
            ease: "power3.inOut",
          });
      }

      gsap.to(".temperature-fill", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".temperature-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: !isMobile,
        },
      });

      gsap.to(".flame-layer-one", {
        yPercent: -32,
        scale: 1.22,
        ease: "none",
        scrollTrigger: {
          trigger: ".temperature-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".flame-layer-two", {
        yPercent: -55,
        scale: 1.4,
        rotate: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".temperature-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(".heat-stages span", {
        y: 38,
        opacity: 0,
        stagger: 0.18,
        scrollTrigger: {
          trigger: ".temperature-section",
          start: "top 45%",
          end: "bottom 55%",
          scrub: 1,
        },
      });

      gsap.utils.toArray(".signal-card").forEach((card, index) => {
        gsap.from(card, {
          ...(isMobile
            ? { y: 48, opacity: 0 }
            : {
                x: index % 2 === 0 ? -120 : 120,
                rotate: index % 2 === 0 ? -8 : 8,
                opacity: 0,
              }),
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "top 45%",
            scrub: isMobile ? 0.4 : 1,
          },
        });
      });

      gsap.utils.toArray(".fire-card").forEach((card) => {
        const cardImage = card.querySelector(".fire-card-image img");
        if (!isMobile && cardImage) {
          gsap.to(cardImage, {
            yPercent: -12,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        gsap.from(card, {
          y: isMobile ? 40 : 90,
          opacity: 0,
          ...(isMobile ? {} : { rotateX: 18 }),
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            end: "top 58%",
            scrub: isMobile ? 0.4 : 0.8,
          },
        });
      });

      const track = document.querySelector(".ritual-track");
      if (track && !isMobile) {
        gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth + 80),
          ease: "none",
          scrollTrigger: {
            trigger: ".ritual-section",
            start: "top top",
            end: () => `+=${track.scrollWidth}`,
            scrub: 1,
            pin: ".ritual-pin",
            invalidateOnRefresh: true,
          },
        });
      } else if (track) {
        gsap.set(track, { clearProps: "transform" });
        gsap.from(".ritual-frame", {
          y: 36,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ritual-section",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      gsap.utils.toArray(".reveal-image").forEach((figure) => {
        const image = figure.querySelector("img");
        if (!image) return;

        if (isMobile) {
          gsap.from(image, {
            opacity: 0,
            y: 28,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: figure,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });
          return;
        }

        gsap.fromTo(
          image,
          { clipPath: "inset(100% 0 0 0)", scale: 1.18 },
          {
            clipPath: "inset(0% 0 0 0)",
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: figure,
              start: "top 80%",
              end: "top 35%",
              scrub: 1,
            },
          },
        );
      });

      gsap.from(".reserve-seat-glow", {
        scale: 0.88,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reserve-seat-section",
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".reserve-seat-headline, .reserve-seat-subhead, .reserve-seat-cta", {
        y: isMobile ? 32 : 52,
        opacity: 0,
        stagger: 0.16,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reserve-seat-section",
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".access-panel", {
        scale: isMobile ? 1 : 0.92,
        opacity: 0,
        ...(isMobile ? {} : { filter: "blur(16px)" }),
        scrollTrigger: {
          trigger: ".access-section",
          start: "top 70%",
          end: "top 35%",
          scrub: isMobile ? 0.4 : 1,
        },
      });
    }, appRef);

    const images = Array.from(appRef.current?.querySelectorAll("img") || []);
    const refresh = () => {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const pendingImages = images.filter((image) => !image.complete);

    if (pendingImages.length === 0) {
      refresh();
    } else {
      pendingImages.forEach((image) => {
        image.addEventListener("load", refresh, { once: true });
        image.addEventListener("error", refresh, { once: true });
      });
      window.addEventListener("load", refresh, { once: true });
    }

    const initialRefresh = window.setTimeout(refresh, 250);

    return () => {
      window.clearTimeout(initialRefresh);
      window.removeEventListener("load", refresh);
      pendingImages.forEach((image) => {
        image.removeEventListener("load", refresh);
        image.removeEventListener("error", refresh);
      });
      context.revert();
      document.documentElement.classList.remove("is-mobile");
    };
  }, []);

  return (
    <main className="katana-site" ref={appRef}>
      <CustomCursor />
      <Navigation />
      <SignalSection />
      <FractureWordmark />
      <TemperatureSection />
      <FireMenu />
      <RitualSection />
      <NocturneGallery />
      <ReserveSeatSection />
      <AccessSection />
    </main>
  );
}

export default App;
