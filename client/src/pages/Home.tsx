import { FormEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Globe2,
  Layers3,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  PenTool,
  Search,
  Send,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Globe2,
    title: "Web platforms",
    description: "High-performing websites and web applications that turn attention into action.",
    tags: ["Websites", "Applications"],
  },
  {
    number: "02",
    icon: MonitorSmartphone,
    title: "Mobile products",
    description: "Native-feeling mobile experiences that keep your customers close to your brand.",
    tags: ["iOS & Android", "React Native"],
  },
  {
    number: "03",
    icon: Palette,
    title: "Brand & experience",
    description: "Distinctive visual systems and intuitive UX that make your business memorable.",
    tags: ["UI / UX", "Branding"],
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Growth systems",
    description: "SEO, content and campaign systems that bring the right people to your door.",
    tags: ["SEO", "Marketing"],
  },
  {
    number: "05",
    icon: Layers3,
    title: "E-commerce",
    description: "Commerce experiences designed to make browsing, buying and returning effortless.",
    tags: ["Shopify", "Custom"],
  },
  {
    number: "06",
    icon: Code2,
    title: "Custom software",
    description: "Thoughtful software solutions built around the way your business actually works.",
    tags: ["Automation", "Integrations"],
  },
];

const projects = [
  {
    category: "E-commerce · Strategy + Build",
    title: "Arc Supply Co.",
    description: "A calmer, faster shopping experience for a design-led homeware brand.",
    className: "project-arc",
    metric: "+42% conversion",
  },
  {
    category: "SaaS · Product Design",
    title: "Lumen Console",
    description: "A decision-making dashboard that makes complex operations feel simple.",
    className: "project-lumen",
    metric: "3.2× faster insight",
  },
  {
    category: "Hospitality · Digital Growth",
    title: "The Common Table",
    description: "A digital home for a neighborhood restaurant group with more room to grow.",
    className: "project-table",
    metric: "+68% direct bookings",
  },
];

const faqs = [
  {
    question: "How long does a typical website project take?",
    answer: "Most focused website projects take 6–10 weeks from kickoff to launch. We share a clear roadmap after the first discovery conversation, so you always know what happens next.",
  },
  {
    question: "What do you need from us to get started?",
    answer: "A clear sense of your goals, audience and current challenges is enough for the first conversation. We help you shape the rest — including content, priorities and the right technical approach.",
  },
  {
    question: "Can you work with our existing team or technology?",
    answer: "Absolutely. We regularly plug into in-house teams and existing stacks. Our recommendations are practical, documented and designed to make your team more effective, not replace it.",
  },
  {
    question: "Do you provide support after launch?",
    answer: "Yes. Every launch includes a handover, and we offer flexible ongoing support for maintenance, improvements, analytics and growth experiments.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. Northstar works remotely with ambitious teams across time zones. Our process is designed to stay clear, collaborative and momentum-driven wherever you are.",
  },
];

const technologies = ["React", "Next.js", "Node.js", "JavaScript", "Shopify", "WordPress", "React Native", "Figma", "GA4", "MongoDB"];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function SectionLabel({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <div className={`section-label ${light ? "section-label-light" : ""}`}>
      <span className="label-line" />
      <span>{children}</span>
    </div>
  );
}

function ArrowLink({ children, href = "#contact" }: { children: string; href?: string }) {
  return (
    <a className="arrow-link" href={href}>
      <span>{children}</span>
      <ArrowRight size={16} strokeWidth={1.8} />
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="site-shell">
      <header className={`site-nav ${scrolled ? "nav-scrolled" : ""}`}>
        <div className="nav-inner">
          <a className="brand" href="#top" onClick={closeMenu}>
            <BrandMark />
            <span className="brand-wordmark">northstar<span>.</span></span>
          </a>
          <nav className={`nav-links ${menuOpen ? "nav-links-open" : ""}`} aria-label="Primary navigation">
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#process" onClick={closeMenu}>Process</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="mobile-nav-cta" href="#contact" onClick={closeMenu}>Start a project <ArrowRight size={15} /></a>
          </nav>
          <a className="nav-cta" href="#contact">Start a project <ArrowRight size={15} /></a>
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-grid" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Digital partner for ambitious teams</div>
              <h1>Make your next<br /><em>move matter.</em></h1>
              <p className="hero-lead">We combine strategy, design and technology to build digital experiences that move businesses forward.</p>
              <div className="hero-actions">
                <a className="button button-coral" href="#contact">Start your project <ArrowRight size={17} /></a>
                <a className="text-button text-button-light" href="#work">See our work <span className="button-arrow">↘</span></a>
              </div>
              <div className="hero-note"><span className="note-check"><Check size={12} /></span> No hard sell. Just a useful first conversation.</div>
            </div>

            <div className="hero-visual" aria-label="Northstar growth dashboard preview">
              <div className="orbit orbit-large" />
              <div className="orbit orbit-small" />
              <div className="dashboard-window">
                <div className="window-topbar"><div className="window-dots"><i /><i /><i /></div><span>northstar / growth overview</span><span className="window-menu">···</span></div>
                <div className="dashboard-body">
                  <div className="dashboard-heading"><div><span className="mini-kicker">OVERVIEW</span><strong>Momentum, in view.</strong></div><span className="date-pill">Last 30 days <ChevronDown size={12} /></span></div>
                  <div className="dashboard-stats">
                    <div className="dashboard-stat stat-primary"><span>Qualified traffic</span><strong>84.6k</strong><small><TrendingUp size={12} /> 18.4%</small></div>
                    <div className="dashboard-stat"><span>Conversion rate</span><strong>4.82%</strong><small><TrendingUp size={12} /> 0.8%</small></div>
                  </div>
                  <div className="chart-card"><div className="chart-header"><span>Performance</span><span className="chart-legend"><i /> This month</span></div><svg viewBox="0 0 420 128" preserveAspectRatio="none" role="img" aria-label="Rising performance chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#ef6b57" stopOpacity=".3" /><stop offset="100%" stopColor="#ef6b57" stopOpacity="0" /></linearGradient></defs><path d="M0,108 C22,106 28,88 50,93 S77,102 98,76 S132,78 148,61 S170,66 187,68 S216,43 236,51 S265,54 282,36 S305,48 324,27 S349,36 365,15 S399,22 420,4 V128 H0 Z" fill="url(#chartFill)" /><path d="M0,108 C22,106 28,88 50,93 S77,102 98,76 S132,78 148,61 S170,66 187,68 S216,43 236,51 S265,54 282,36 S305,48 324,27 S349,36 365,15 S399,22 420,4" fill="none" stroke="#ef6b57" strokeWidth="3" strokeLinecap="round" /></svg><div className="chart-labels"><span>01 May</span><span>15 May</span><span>30 May</span></div></div>
                  <div className="dashboard-bottom"><div className="mini-activity"><span className="mini-kicker">ACTIVE PROJECTS</span><div className="activity-row"><i className="activity-icon orange"><Zap size={12} /></i><span>Arc Supply Co.</span><b>On track</b></div><div className="activity-row"><i className="activity-icon blue"><Sparkles size={12} /></i><span>Lumen Console</span><b>In review</b></div></div><div className="ring-stat"><div className="ring-progress"><span>78</span><small>%</small></div><span>Goal progress</span></div></div>
                </div>
              </div>
              <div className="floating-chip chip-top"><span className="chip-pulse" /> Live growth system</div>
              <div className="floating-chip chip-bottom"><span className="chip-icon"><Target size={13} /></span> Strategy first</div>
            </div>
          </div>
          <div className="hero-footer container"><span>Trusted by teams building what&apos;s next</span><div className="hero-logos"><b>arc</b><b>lumen</b><b>COMMON</b><b>fieldwork</b><b>monument</b></div><span className="scroll-cue">Scroll to explore <span>↓</span></span></div>
        </section>

        <section className="signal-strip"><div className="container signal-inner"><span>Strategy</span><i>✳</i><span>Design</span><i>✳</i><span>Technology</span><i>✳</i><span>Growth</span><i>✳</i><span>Strategy</span><i>✳</i><span>Design</span></div></section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading services-heading"><div><SectionLabel>What we do</SectionLabel><h2>Digital work with<br /><span>business intent.</span></h2></div><div className="heading-aside"><p>From your first idea to your next stage of growth, we bring the right blend of clarity, craft and technical confidence.</p><ArrowLink href="#contact">Talk to our team</ArrowLink></div></div>
            <div className="services-grid">{services.map((service) => { const Icon = service.icon; return <article className="service-card" key={service.number}><div className="service-top"><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={21} strokeWidth={1.65} /></span></div><h3>{service.title}</h3><p>{service.description}</p><div className="service-footer"><div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Learn more about ${service.title}`}><ArrowRight size={17} /></a></div></article>; })}</div>
          </div>
        </section>

        <section className="section dark-section why-section">
          <div className="container"><div className="why-layout"><div className="why-intro"><SectionLabel light>Why Northstar</SectionLabel><h2>Big enough<br />to <em>matter.</em><br />Small enough<br />to <em>care.</em></h2><p>Senior people, direct communication and work that stays connected to the outcome you actually care about.</p><a className="text-button text-button-light" href="#about">Meet the team <span className="button-arrow">↘</span></a></div><div className="why-grid"><div className="why-card why-card-featured"><span className="why-icon"><Compass size={22} /></span><span className="why-index">01</span><h3>Clarity before<br />creation.</h3><p>We turn messy questions into a focused plan your whole team can believe in.</p><div className="why-line" /></div><div className="why-card"><span className="why-icon"><PenTool size={22} /></span><span className="why-index">02</span><h3>Craft with<br />purpose.</h3><p>Every pixel and interaction earns its place by making the experience better.</p><div className="why-line" /></div><div className="why-card"><span className="why-icon"><BarChart3 size={22} /></span><span className="why-index">03</span><h3>Momentum that<br />compounds.</h3><p>We build systems your team can keep improving long after launch day.</p><div className="why-line" /></div><div className="why-stat"><strong>98<span>%</span></strong><p>of our work comes from referrals and returning partners.</p><div className="stat-stars">★★★★★</div></div></div></div></div>
        </section>

        <section className="section about-section" id="about"><div className="container"><div className="about-layout"><div className="about-art"><div className="art-caption"><span>01 / 04</span><span>How we think</span></div><div className="art-core"><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-ring ring-three" /><div className="art-spark">✦</div><div className="art-label art-label-one">strategy</div><div className="art-label art-label-two">technology</div><div className="art-label art-label-three">design</div></div><div className="art-bottom"><span>Northstar / Est. 2020</span><span>Built for forward motion ↗</span></div></div><div className="about-copy"><SectionLabel>Our point of view</SectionLabel><h2>We don&apos;t just build digital products. <span>We build business growth.</span></h2><p className="about-lead">The best digital work sits at the intersection of what people need and what your business is ready for next.</p><p>That&apos;s why we bring strategy, design, technology and growth thinking into the same room — and keep the conversation grounded in real outcomes from day one.</p><div className="about-checks"><span><Check size={14} /> Senior-led from kickoff to launch</span><span><Check size={14} /> Practical, collaborative partnership</span><span><Check size={14} /> Built to evolve with your business</span></div><ArrowLink href="#contact">More about Northstar</ArrowLink></div></div></div></section>

        <section className="tech-section"><div className="container tech-inner"><div className="tech-title"><SectionLabel>Our toolkit</SectionLabel><h2>Powered by<br /><span>the right tech.</span></h2></div><div className="tech-list">{technologies.map((technology, index) => <div className="tech-pill" key={technology}><span className="tech-dot" style={{ opacity: 0.45 + ((index % 4) * 0.12) }} />{technology}</div>)}</div></div></section>

        <section className="section work-section" id="work"><div className="container"><div className="section-heading"><div><SectionLabel>Selected work</SectionLabel><h2>Work that<br /><span>speaks for itself.</span></h2></div><div className="heading-aside"><p>A few recent engagements where a sharper digital experience unlocked a clearer path forward.</p><ArrowLink href="#contact">Start a conversation</ArrowLink></div></div><div className="projects-grid">{projects.map((project, index) => <article className={`project-card ${project.className}`} key={project.title}><div className="project-visual"><div className="project-ui"><div className="project-ui-top"><span /><span /><span /></div>{index === 0 && <><div className="arc-word">ARC<span>◒</span></div><div className="arc-product"><i /><i /><i /></div></>}{index === 1 && <><div className="lumen-nav"><b>LUMEN</b><span>Overview</span><span>Signals</span><span>Reports</span></div><div className="lumen-chart"><span>Q1 performance</span><strong>+24.8%</strong><svg viewBox="0 0 320 72" preserveAspectRatio="none"><path d="M0,63 C24,54 36,60 52,44 S83,51 99,33 S130,41 151,28 S181,35 196,17 S231,27 253,13 S288,18 320,2" fill="none" stroke="#fbfbf9" strokeWidth="2" /></svg></div></>}{index === 2 && <><div className="table-sun" /><div className="table-type">The<br /><em>Common</em><br />Table</div><div className="table-button">Reserve a table <ArrowRight size={12} /></div></>}</div><span className="project-metric">{project.metric}</span></div><div className="project-details"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p></div><ArrowLink href="#contact">View case study</ArrowLink></div></article>)}</div></div></section>

        <section className="section process-section" id="process"><div className="container"><div className="process-heading"><SectionLabel>How we work</SectionLabel><h2>From idea<br />to <em>impact.</em></h2><p>A clear process. No black boxes. Just the right conversation at the right time.</p></div><div className="process-list"><div className="process-line" />{[{number: "01", title: "Discover", text: "We understand your business, your audience and the opportunity in front of you."}, {number: "02", title: "Shape", text: "We turn insight into a focused strategy, a clear story and a practical roadmap."}, {number: "03", title: "Build", text: "We design and develop with care, keeping your team close and the work moving."}, {number: "04", title: "Grow", text: "We launch, learn and keep making the digital experience more valuable."}].map((step) => <div className="process-step" key={step.number}><div className="process-number">{step.number}</div><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div></div></section>

        <section className="marketing-section"><div className="container marketing-inner"><div className="marketing-copy"><div className="eyebrow"><span className="eyebrow-dot" /> Growth, not noise</div><h2>Turn attention<br />into <em>traction.</em></h2><p>Good marketing isn&apos;t about being everywhere. It&apos;s about being useful, relevant and easy to choose.</p><a className="button button-ink" href="#contact">Grow my business <ArrowRight size={17} /></a></div><div className="marketing-visual"><div className="marketing-header"><div><span className="mini-kicker">GROWTH ENGINE</span><strong>Momentum is building.</strong></div><div className="live-indicator"><i /> Live</div></div><div className="marketing-bars"><div className="bar-labels"><span>Reach</span><span>Consider</span><span>Convert</span><span>Retain</span></div><div className="bars"><i style={{ height: "39%" }} /><i style={{ height: "54%" }} /><i style={{ height: "69%" }} /><i style={{ height: "86%" }} /></div><div className="bar-values"><b>24k</b><b>38k</b><b>52k</b><b>67k</b></div></div><div className="marketing-foot"><span><TrendingUp size={14} /> +34.6% this quarter</span><span>Last updated just now</span></div></div></div></section>

        <section className="section testimonials-section"><div className="container"><div className="section-heading"><div><SectionLabel>Kind words</SectionLabel><h2>Good work gets<br /><span>remembered.</span></h2></div><div className="heading-aside"><p>We care about the experience of working together as much as the experience we create.</p><div className="testimonial-nav"><button aria-label="Previous testimonial">←</button><button aria-label="Next testimonial">→</button></div></div></div><div className="testimonials-grid"><article className="testimonial-card testimonial-featured"><div className="quote-mark">“</div><p>Northstar brought a rare combination of strategic clarity and creative ambition. We finally have a digital presence that feels like us — and works hard for us.</p><div className="testimonial-person"><div className="avatar avatar-sage">MC</div><div><strong>Maya Chen</strong><span>Co-founder · Arc Supply Co.</span></div><div className="stars">★★★★★</div></div></article><article className="testimonial-card"><div className="quote-mark">“</div><p>They made a complex product feel simple. The new site gives our sales team confidence and our customers a much clearer way in.</p><div className="testimonial-person"><div className="avatar avatar-blue">DR</div><div><strong>Devon Reed</strong><span>Growth lead · Lumen</span></div><div className="stars">★★★★★</div></div></article><article className="testimonial-card"><div className="quote-mark">“</div><p>Thoughtful, fast and genuinely collaborative. It felt like having an expert digital team beside us, not another supplier.</p><div className="testimonial-person"><div className="avatar avatar-orange">SL</div><div><strong>Samira Lewis</strong><span>Director · The Common Table</span></div><div className="stars">★★★★★</div></div></article></div></div></section>

        <section className="section faq-section"><div className="container faq-layout"><div className="faq-intro"><SectionLabel>Good to know</SectionLabel><h2>Questions,<br /><span>answered.</span></h2><p>Still curious? Tell us what you&apos;re working on and we&apos;ll point you in the right direction.</p><ArrowLink href="#contact">Ask us anything</ArrowLink></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={faq.question}><button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span><small>0{index + 1}</small>{faq.question}</span><span className="faq-icon">{openFaq === index ? <X size={17} /> : <PlusIcon />}</span></button>{openFaq === index && <div className="faq-answer"><p>{faq.answer}</p></div>}</div>)}</div></div></section>

        <section className="cta-section"><div className="cta-grid" /><div className="container cta-inner"><SectionLabel light>Let&apos;s make a move</SectionLabel><h2>Ready to build<br /><em>something better?</em></h2><p>Tell us a little about what&apos;s next. We&apos;ll bring a point of view, a plan and a good question or two.</p><a className="button button-coral" href="#contact">Start your project <ArrowRight size={17} /></a><span className="cta-orbit cta-orbit-one" /><span className="cta-orbit cta-orbit-two" /></div></section>

        <section className="section contact-section" id="contact"><div className="container contact-layout"><div className="contact-intro"><SectionLabel>Start a conversation</SectionLabel><h2>Let&apos;s talk<br /><span>about what&apos;s next.</span></h2><p>Share a little about your goals, timeline or even the thing that&apos;s keeping you up at night. We&apos;ll get back to you within two working days.</p><div className="contact-details"><a href="mailto:hello@northstar.digital"><span className="detail-icon"><MessageCircle size={16} /></span><span><small>Email us</small>hello@northstar.digital</span></a><a href="tel:+1555014288"><span className="detail-icon"><Compass size={16} /></span><span><small>Call us</small>+1 (555) 014-288</span></a><div><span className="detail-icon"><Globe2 size={16} /></span><span><small>Based in</small>Working worldwide</span></div></div></div><div className="contact-form-wrap">{submitted ? <div className="success-state"><div className="success-icon"><Check size={22} /></div><h3>Thanks — we&apos;ve got it.</h3><p>Your project request is safely in. We&apos;ll be in touch within two working days.</p><button className="text-button" onClick={() => setSubmitted(false)}>Send another message <ArrowRight size={15} /></button></div> : <form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label>Full name<input required placeholder="Your name" /></label><label>Work email<input required type="email" placeholder="you@company.com" /></label></div><div className="form-row"><label>Company<input placeholder="Company name" /></label><label>What can we help with?<select defaultValue=""><option value="" disabled>Select a service</option><option>Web platform</option><option>Brand & experience</option><option>Growth systems</option><option>Custom software</option></select></label></div><label>Tell us a little about the project<textarea required placeholder="What are you hoping to make possible?" rows={4} /></label><div className="form-bottom"><span>Usually replies within 2 working days.</span><button className="button button-ink" type="submit">Send project request <Send size={15} /></button></div></form>}</div></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-top"><div className="footer-brand"><a className="brand brand-footer" href="#top"><BrandMark /><span className="brand-wordmark">northstar<span>.</span></span></a><p>Digital experiences for businesses ready to move forward.</p><div className="social-links"><a href="#contact">in</a><a href="#contact">ig</a><a href="#contact">x</a><a href="#contact">gh</a></div></div><div className="footer-column"><span>Explore</span><a href="#services">Services</a><a href="#about">About us</a><a href="#work">Selected work</a><a href="#process">Our process</a></div><div className="footer-column"><span>Capabilities</span><a href="#services">Web platforms</a><a href="#services">Brand & UX</a><a href="#services">Growth systems</a><a href="#services">Custom software</a></div><div className="footer-column footer-contact"><span>Start something</span><a href="mailto:hello@northstar.digital">hello@northstar.digital</a><a href="#contact">Book a discovery call <ArrowUpRightIcon /></a></div></div><div className="container footer-bottom"><span>© 2026 Northstar Digital. All rights reserved.</span><span>Built with intent <span className="footer-star">✦</span></span></div></footer>
    </div>
  );
}

function PlusIcon() {
  return <span className="plus-icon"><i /><i /></span>;
}

function ArrowUpRightIcon() {
  return <ArrowRight size={14} className="arrow-up-right" />;
}
