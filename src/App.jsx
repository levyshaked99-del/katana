import "./App.css";

const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Results", href: "#results" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#consultation" },
];

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "12,000+", label: "Treatments Performed" },
  { value: "98%", label: "Client Satisfaction" },
];

const treatments = [
  {
    name: "Signature Skin Architecture",
    detail: "A bespoke resurfacing and collagen protocol designed for luminous, camera-ready skin.",
    meta: "Texture · Tone · Radiance",
  },
  {
    name: "Facial Balancing",
    detail: "Subtle structural refinement guided by proportion, restraint and natural movement.",
    meta: "Contours · Harmony · Lift",
  },
  {
    name: "Regenerative Glow Therapy",
    detail: "Advanced biostimulatory care for renewed density, hydration and long-term skin quality.",
    meta: "Collagen · Elasticity · Renewal",
  },
  {
    name: "Aurelle Eye Rejuvenation",
    detail: "A delicate approach to brightening, smoothing and refreshing the most expressive area.",
    meta: "Brightness · Softness · Definition",
  },
];

const results = [
  {
    label: "Skin Refinement",
    timeframe: "12-week protocol",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=88",
  },
  {
    label: "Facial Harmony",
    timeframe: "Private plan",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=88",
  },
  {
    label: "Radiance Renewal",
    timeframe: "Maintenance series",
    image:
      "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=88",
  },
];

const testimonials = [
  {
    quote:
      "Aurelle feels more like a private atelier than an appointment. Every recommendation was measured, elegant and completely personal.",
    author: "Private Client",
    detail: "Beverly Hills",
  },
  {
    quote:
      "The result was refined enough that no one knew what changed. I simply looked rested, polished and more myself.",
    author: "Private Client",
    detail: "Los Angeles",
  },
  {
    quote:
      "The level of discretion, taste and precision is exactly why I trust the institute before important events.",
    author: "Private Client",
    detail: "International",
  },
];

function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <a className="logo" href="#" aria-label="Aurelle Institute home">
        AURELLE <span>INSTITUTE</span>
      </a>

      <div className="nav-links" aria-label="Primary links">
        {navigationItems.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>

      <a className="nav-cta" href="#consultation">
        Book Consultation
      </a>
    </nav>
  );
}

function HeroContent() {
  return (
    <div className="hero-copy">
      <p className="eyebrow">Private Aesthetic Institute</p>
      <h1>
        Beauty Refined.
        <span>Confidence Elevated.</span>
      </h1>
      <p className="subheadline">
        Advanced aesthetic treatments designed to enhance natural beauty with
        precision, discretion and artistry.
      </p>

      <div className="hero-actions">
        <a className="primary-button" href="#consultation">
          Book Private Consultation
        </a>
        <a className="secondary-button" href="#treatments">
          Explore Treatments
        </a>
      </div>

      <p className="hero-note">
        Beverly Hills · By private appointment only
      </p>
    </div>
  );
}

function StatsCard() {
  return (
    <aside className="stats-card" aria-label="Aurelle Institute statistics">
      {stats.map((stat) => (
        <div className="stat" key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </aside>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Luxury aesthetic institute portrait">
      <span className="visual-accent visual-accent-top" aria-hidden="true" />
      <span className="visual-accent visual-accent-bottom" aria-hidden="true" />

      <div className="image-frame">
        <img
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=92"
          alt="High-end editorial beauty portrait with refined luminous styling"
        />
      </div>

      <StatsCard />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero" aria-label="Aurelle Institute hero">
      <Navbar />

      <div className="hero-grid">
        <HeroContent />
        <HeroVisual />
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="section-header">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </div>
  );
}

function TreatmentsSection() {
  return (
    <section className="luxury-section treatments-section" id="treatments">
      <SectionHeader eyebrow="Curated Protocols" title="Treatments with restraint, precision and artistry.">
        Every plan is designed around facial harmony, skin quality and the kind of subtle refinement that reads as effortless.
      </SectionHeader>

      <div className="treatments-grid">
        {treatments.map((treatment, index) => (
          <article className="treatment-card" key={treatment.name}>
            <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
            <p className="treatment-meta">{treatment.meta}</p>
            <h3>{treatment.name}</h3>
            <p>{treatment.detail}</p>
            <a href="#consultation" aria-label={`Book consultation for ${treatment.name}`}>
              Request Private Plan
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function ResultsSection() {
  return (
    <section className="luxury-section results-section" id="results">
      <div className="split-heading">
        <SectionHeader eyebrow="Before & After" title="Visible improvement. Never obvious work.">
          Results are presented as natural evolution: brighter skin, softer transitions and refined proportion.
        </SectionHeader>
        <p className="discretion-note">
          Client imagery is handled with strict discretion. Representative visuals shown for art direction.
        </p>
      </div>

      <div className="results-gallery">
        {results.map((result) => (
          <article className="result-card" key={result.label}>
            <img src={result.image} alt={`${result.label} aesthetic result`} />
            <div className="result-overlay">
              <span>{result.timeframe}</span>
              <h3>{result.label}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="luxury-section testimonials-section" id="experience">
      <SectionHeader eyebrow="Client Experience" title="Trusted by clients who value discretion.">
        A calm, private environment for people who expect extraordinary standards without spectacle.
      </SectionHeader>

      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <figure className="testimonial-card" key={testimonial.quote}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <strong>{testimonial.author}</strong>
              <span>{testimonial.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function DoctorSection() {
  return (
    <section className="luxury-section doctor-section" id="about">
      <div className="doctor-image">
        <img
          src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=88"
          alt="Refined private aesthetic institute doctor portrait"
        />
      </div>

      <div className="doctor-content">
        <SectionHeader eyebrow="About the Doctor" title="An expert eye for natural, elevated beauty.">
          Led by a Beverly Hills aesthetic physician known for precise planning, conservative enhancement and a highly private client experience.
        </SectionHeader>

        <div className="doctor-credentials">
          <div>
            <strong>Board-Certified</strong>
            <span>Aesthetic Medicine</span>
          </div>
          <div>
            <strong>Concierge</strong>
            <span>Private Treatment Plans</span>
          </div>
          <div>
            <strong>Editorial</strong>
            <span>Beauty-Led Philosophy</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConsultationSection() {
  return (
    <section className="consultation-section" id="consultation">
      <div className="consultation-panel">
        <p className="section-eyebrow">Private Consultation</p>
        <h2>Begin with a confidential aesthetic assessment.</h2>
        <p>
          Your first consultation is a considered conversation about goals, facial balance, treatment history and long-term refinement.
        </p>

        <form className="consultation-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            <span>Name</span>
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="you@example.com" />
          </label>
          <label>
            <span>Interest</span>
            <select name="interest" defaultValue="">
              <option value="" disabled>
                Select a treatment focus
              </option>
              <option>Skin refinement</option>
              <option>Facial balancing</option>
              <option>Regenerative treatments</option>
              <option>Private event preparation</option>
            </select>
          </label>
          <button type="submit">Request Consultation</button>
        </form>
      </div>
    </section>
  );
}

function App() {
  return (
    <main className="site-shell">
      <HeroSection />
      <TreatmentsSection />
      <ResultsSection />
      <TestimonialsSection />
      <DoctorSection />
      <ConsultationSection />
    </main>
  );
}

export default App;
