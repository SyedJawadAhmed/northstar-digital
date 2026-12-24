import ServiceArt from "./ServiceArt";
import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";

const EMAIL = "ahmedsayedjawad50@gmail.com";
const PHONE_LABEL = "+92 336 7120777";
const PHONE = "923367120777";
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
    choice: "Website",
    summary: "A website or web app that explains what you do and makes it easy for people to contact, book or buy.",
    includes: ["Pages planned around your business", "A layout that works on phones and computers", "Contact form or WhatsApp button", "Websites from $299 to $500, first year of hosting included"],
    description: "High-performing websites and web applications that turn attention into action.",
    tags: ["Websites", "Applications"],
  },
  {
    number: "02",
    icon: MonitorSmartphone,
    title: "Mobile products",
    choice: "Mobile app",
    summary: "An app for iPhone and Android, for customers who come back to you often.",
    includes: ["Planning the screens your customers need", "App design you can review before building", "One React Native build for iOS and Android", "Testing together before it is finished"],
    description: "Native-feeling mobile experiences that keep your customers close to your brand.",
    tags: ["iOS & Android", "React Native"],
  },
  {
    number: "03",
    icon: Palette,
    title: "Brand & experience",
    choice: "Brand & experience",
    summary: "A consistent look for your business and screens that are easy to use.",
    includes: ["Colours, fonts and logo use that match", "Page and screen designs before development", "Clear wording and simple navigation", "Designs that work on phones and computers"],
    description: "Distinctive visual systems and intuitive UX that make your business memorable.",
    tags: ["UI / UX", "Branding"],
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Growth systems",
    choice: "Growth systems",
    summary: "Work that helps the right people find your business and get in touch.",
    includes: ["Clear page titles and descriptions", "Content that answers your customers' questions", "Simple campaign pages", "Easy ways for visitors to contact you"],
    description: "SEO, content and campaign systems that bring the right people to your door.",
    tags: ["SEO", "Marketing"],
  },
  {
    number: "05",
    icon: Layers3,
    title: "E-commerce",
    choice: "Online shop",
    summary: "An online shop where customers can browse, pay and order without trouble.",
    includes: ["A shop designed around your products", "Product pages and categories", "Cart and checkout setup", "Help with adding your products"],
    description: "Commerce experiences designed to make browsing, buying and returning effortless.",
    tags: ["Online store", "Custom"],
  },
  {
    number: "06",
    icon: Code2,
    title: "Custom software",
    choice: "Custom software",
    summary: "Software made for the way you already work, to cut repeated manual tasks.",
    includes: ["Dashboards and internal tools", "Automation of repeated steps", "Connections between the services you use", "A first version you can test before it grows"],
    description: "Thoughtful software solutions built around the way your business actually works.",
    tags: ["Automation", "Integrations"],
  },
];

const projects = [
  {
    category: "Design concept · Online shop",
    title: "Online clothing store",
    service: "Online shop",
    message: "I want an online clothing store for my business, like the one in your sample design.",
    points: ["Product photos up front", "Offers visitors can't miss", "Easy to browse on a phone"],
    description: "A shop front that puts the offer and the product first.",
    className: "project-arc",
    image: "/work/shop.webp",
  },
  {
    category: "Design concept · Software",
    title: "Store analytics dashboard",
    service: "Custom software",
    message: "I want a store analytics dashboard for my business, like the one in your sample design.",
    points: ["Sales and orders together", "Simple charts", "One screen for the day"],
    description: "Sales, orders and products on one screen.",
    className: "project-lumen",
    image: "/work/dashboard.webp",
  },
  {
    category: "Design concept · Restaurant",
    title: "Food ordering website",
    service: "Website",
    message: "I want a food ordering website for my restaurant, like the one in your sample design.",
    points: ["Menu with photos", "A clear order button", "Made for hungry phone users"],
    description: "A warm, simple page that gets visitors to order.",
    className: "project-table",
    image: "/work/restaurant.webp",
  },
];

const faqs = [
  {
    question: "How much does a website cost?",
    answer: "Websites are $299 to $500, including the first year of hosting. We agree the price before work starts. A domain name and later years of hosting are extra.",
  },
  {
    question: "How long does a website project take?",
    answer: "It depends on the number of pages and how quickly the content is ready. We agree a date before I start.",
  },
  {
    question: "What do you need from me to get started?",
    answer: "Your business name, what you sell or do, your contact details and any photos or logo you have.",
  },
  {
    question: "Do you provide support after launch?",
    answer: "Yes. Message me after launch and we can agree what help you need.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. I work remotely with clients anywhere, by WhatsApp, phone or email.",
  },
];

const technologies = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "React Native", "Tailwind CSS", "Vite", "GitHub"];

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
  const [activeService, setActiveService] = useState<(typeof services)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // The browser's own dialog handles focus and the Escape key.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!activeService || !dialog || dialog.open) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }, [activeService]);

  const closeService = () => dialogRef.current?.close();

  // Fill the form from a sample card, without overwriting what the client typed.
  const askAboutProject = (service: string, message: string) => {
    const select = document.querySelector<HTMLSelectElement>('.contact-form select[name="service"]');
    const details = document.querySelector<HTMLTextAreaElement>('.contact-form textarea[name="details"]');
    if (select) select.value = service;
    if (details && (!details.value.trim() || projects.some((item) => item.message === details.value))) details.value = message;
  };

  const askAboutService = () => {
    const select = document.querySelector<HTMLSelectElement>('.contact-form select[name="service"]');
    if (select && activeService) select.value = activeService.choice;
    closeService();
    document.body.style.overflow = "";
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Blocks rise into view once as you scroll; skipped for people who turn motion off.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = document.querySelectorAll<HTMLElement>(
      ".section-heading, .service-card, .why-intro, .why-card, .why-stat, .about-art, .about-copy, .concept-card, .tech-title, .tech-pill, .faq-intro, .faq-list, .faq-item, .cta-inner, .footer-top, .process-step, .marketing-copy, .marketing-visual, .contact-intro, .contact-form-wrap",
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    items.forEach((item) => {
      const index = Array.from(item.parentElement?.children ?? []).indexOf(item);
      item.style.setProperty("--delay", `${(index % 4) * 80}ms`);
      item.classList.add("reveal");
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);

  // A soft light follows the pointer across the service cards.
  const spotlight = (event: MouseEvent<HTMLDivElement>) => {
    const card = (event.target as HTMLElement).closest<HTMLElement>(".service-card");
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - box.left}px`);
    card.style.setProperty("--y", `${event.clientY - box.top}px`);
  };

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim() || "-";
    const message = [
      "Hello Syed, I would like to discuss a project.",
      "",
      `Name: ${field("name")}`,
      `Email: ${field("email")}`,
      `Company: ${field("company")}`,
      `Service: ${field("service")}`,
      "",
      field("details"),
    ].join("\n");
    // Phones open the app through wa.me; computers go straight to WhatsApp Web, skipping the "choose app" page.
    const text = encodeURIComponent(message);
    const url = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
      ? `https://wa.me/${PHONE}?text=${text}`
      : `https://web.whatsapp.com/send?phone=${PHONE}&text=${text}`;
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url;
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
              <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Freelance web designer</div>
              <h1>Make your next<br /><em>move matter.</em></h1>
              <p className="hero-lead">I combine strategy, design and technology to build digital experiences that move businesses forward.</p>
              <div className="hero-actions">
                <a className="button button-coral" href="#contact">Start your project <ArrowRight size={17} /></a>
                <a className="text-button text-button-light" href="#work">See concepts <span className="button-arrow">↘</span></a>
              </div>
              <div className="hero-note"><span className="note-check"><Check size={12} /></span> No hard sell. Just a useful first conversation.</div>
            </div>

            <div className="hero-visual" aria-label="Northstar growth dashboard preview">
              <div className="orbit orbit-large" />
              <div className="orbit orbit-small" />
              <div className="dashboard-window">
                <div className="window-topbar"><div className="window-dots"><i /><i /><i /></div><span>sample dashboard</span><span className="window-menu">···</span></div>
                <div className="dashboard-body">
                  <div className="dashboard-heading"><div><span className="mini-kicker">OVERVIEW</span><strong>Momentum, in view.</strong></div><span className="date-pill">Last 30 days <ChevronDown size={12} /></span></div>
                  <div className="dashboard-stats">
                    <div className="dashboard-stat stat-primary"><span>Qualified traffic</span><strong>84.6k</strong><small><TrendingUp size={12} /> 18.4%</small></div>
                    <div className="dashboard-stat"><span>Conversion rate</span><strong>4.82%</strong><small><TrendingUp size={12} /> 0.8%</small></div>
                  </div>
                  <div className="chart-card"><div className="chart-header"><span>Performance</span><span className="chart-legend"><i /> This month</span></div><svg viewBox="0 0 420 128" preserveAspectRatio="none" role="img" aria-label="Rising performance chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#ef6b57" stopOpacity=".3" /><stop offset="100%" stopColor="#ef6b57" stopOpacity="0" /></linearGradient></defs><path d="M0,108 C22,106 28,88 50,93 S77,102 98,76 S132,78 148,61 S170,66 187,68 S216,43 236,51 S265,54 282,36 S305,48 324,27 S349,36 365,15 S399,22 420,4 V128 H0 Z" fill="url(#chartFill)" /><path d="M0,108 C22,106 28,88 50,93 S77,102 98,76 S132,78 148,61 S170,66 187,68 S216,43 236,51 S265,54 282,36 S305,48 324,27 S349,36 365,15 S399,22 420,4" fill="none" stroke="#ef6b57" strokeWidth="3" strokeLinecap="round" /></svg><div className="chart-labels"><span>01 May</span><span>15 May</span><span>30 May</span></div></div>
                  <div className="dashboard-bottom"><div className="mini-activity"><span className="mini-kicker">ACTIVE PROJECTS</span><div className="activity-row"><i className="activity-icon orange"><Zap size={12} /></i><span>Homeware store</span><b>On track</b></div><div className="activity-row"><i className="activity-icon blue"><Sparkles size={12} /></i><span>Booking site</span><b>In review</b></div></div><div className="ring-stat"><div className="ring-progress"><span>78</span><small>%</small></div><span>Goal progress</span></div></div>
                </div>
              </div>
              
            </div>
          </div>
          </section>

        <section className="signal-strip" aria-label="Services"><div className="signal-track"><div className="signal-group"><span>Websites</span><i>✳</i><span>Online shops</span><i>✳</i><span>Mobile apps</span><i>✳</i><span>Branding</span><i>✳</i><span>Search</span><i>✳</i><span>Automation</span><i>✳</i></div><div className="signal-group" aria-hidden="true"><span>Websites</span><i>✳</i><span>Online shops</span><i>✳</i><span>Mobile apps</span><i>✳</i><span>Branding</span><i>✳</i><span>Search</span><i>✳</i><span>Automation</span><i>✳</i></div></div></section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading services-heading"><div><SectionLabel>What I do</SectionLabel><h2>Digital work with<br /><span>business intent.</span></h2></div><div className="heading-aside"><p>From your first idea to your next stage of growth, I bring the right blend of clarity, craft and technical confidence.</p><ArrowLink href="#contact">Talk to me</ArrowLink></div></div>
            <div className="services-grid" onMouseMove={spotlight}>{services.map((service) => { return <article className="service-card" key={service.number}><h3>{service.title}</h3><p>{service.description}</p><ServiceArt kind={service.title} /><button type="button" className="service-more" aria-haspopup="dialog" aria-label={`View details about ${service.title}`} onClick={() => setActiveService(service)}>View details</button></article>; })}</div>
          </div>
        </section>

        <section className="section dark-section why-section">
          <div className="container"><div className="why-layout"><div className="why-intro"><SectionLabel light>Why work with me</SectionLabel><h2>Big enough<br />to <em>matter.</em><br />Small enough<br />to <em>care.</em></h2><p>One person, direct communication and work that stays connected to the outcome you actually care about.</p><a className="text-button text-button-light" href="#about">About me <span className="button-arrow">↘</span></a></div><div className="why-grid"><div className="why-card why-card-featured"><span className="why-icon"><Compass size={22} /></span><span className="why-index">01</span><h3>Clarity before<br />creation.</h3><p>I turn messy questions into a focused plan you can believe in.</p><div className="why-line" /></div><div className="why-card"><span className="why-icon"><PenTool size={22} /></span><span className="why-index">02</span><h3>Craft with<br />purpose.</h3><p>Every pixel and interaction earns its place by making the experience better.</p><div className="why-line" /></div><div className="why-card"><span className="why-icon"><BarChart3 size={22} /></span><span className="why-index">03</span><h3>Momentum that<br />compounds.</h3><p>I build websites you can keep improving long after launch day.</p><div className="why-line" /></div><div className="why-stat"><strong><span>$</span>299</strong><p>Websites from $299 to $500, with the first year of hosting included.</p></div></div></div></div>
        </section>

        <section className="section about-section" id="about"><div className="container"><div className="about-layout"><figure className="about-art about-photo"><img src="/work/syed.webp" alt="Syed Jawad Ahmed, freelance web designer" width={1000} height={1250} loading="lazy" /><figcaption><strong>Syed Jawad Ahmed</strong><span>Freelance web designer</span></figcaption></figure><div className="about-copy"><SectionLabel>My point of view</SectionLabel><h2>I don&apos;t just build digital products. <span>I build for business growth.</span></h2><p className="about-lead">The best digital work sits at the intersection of what people need and what your business is ready for next.</p><p>That&apos;s why I bring strategy, design, technology and growth thinking into the same room — and keep the conversation grounded in real outcomes from day one.</p><div className="about-checks"><span><Check size={14} /> You deal with me from start to launch</span><span><Check size={14} /> Practical, collaborative partnership</span><span><Check size={14} /> Built to evolve with your business</span></div><ArrowLink href="#contact">Talk about your project</ArrowLink></div></div></div></section>

        <section className="tech-section"><div className="container tech-inner"><div className="tech-title"><SectionLabel>My toolkit</SectionLabel><h2>Powered by<br /><span>the right tech.</span></h2></div><div className="tech-list">{technologies.map((technology, index) => <div className="tech-pill" key={technology}><span className="tech-dot" style={{ opacity: 0.45 + ((index % 4) * 0.12) }} />{technology}</div>)}</div></div></section>

        <section className="section work-section" id="work"><div className="container"><div className="section-heading"><div><SectionLabel>Design concepts</SectionLabel><h2>Ideas for<br /><span>your website.</span></h2></div><div className="heading-aside"><p>These are sample concepts, not client projects.</p><ArrowLink href="#contact">Start a conversation</ArrowLink></div></div><div className="concept-list">{projects.map((project) => <article className="concept-card" key={project.title}><div className="concept-stage"><div className="concept-screen"><div className="concept-bar" aria-hidden="true"><i /><i /><i /><span>Sample design</span></div><img src={project.image} alt={`${project.title} design concept`} loading="lazy" /></div></div><div className="concept-info"><p className="concept-type">{project.category.split(" ").slice(3).join(" ")}</p><h3>{project.title}</h3><p>{project.description}</p><ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul><a className="concept-button" href="#contact" onClick={() => askAboutProject(project.service, project.message)}>I want something like this</a></div></article>)}</div></div></section>

        <section className="section process-section" id="process"><div className="container"><div className="process-heading"><SectionLabel>How I work</SectionLabel><h2>From idea<br />to <em>impact.</em></h2><p>A clear process. No black boxes. Just the right conversation at the right time.</p></div><div className="process-list"><div className="process-line" />{[{number: "01", title: "Discover", text: "I learn about your business, your audience and the opportunity in front of you."}, {number: "02", title: "Shape", text: "I turn insight into a focused strategy, a clear story and a practical roadmap."}, {number: "03", title: "Build", text: "I design and develop with care, keeping you close and the work moving."}, {number: "04", title: "Grow", text: "I help you launch, learn and keep making the digital experience more valuable."}].map((step) => <div className="process-step" key={step.number}><div className="process-number">{step.number}</div><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div></div></section>

        <section className="marketing-section"><div className="container marketing-inner"><div className="marketing-copy"><div className="eyebrow"><span className="eyebrow-dot" /> Growth, not noise</div><h2>Turn attention<br />into <em>traction.</em></h2><p>Good marketing isn&apos;t about being everywhere. It&apos;s about being useful, relevant and easy to choose.</p><a className="button button-ink" href="#contact">Grow my business <ArrowRight size={17} /></a></div><div className="marketing-visual"><div className="marketing-header"><div><span className="mini-kicker">GROWTH ENGINE</span><strong>Momentum is building.</strong></div><div className="live-indicator"><i /> Sample</div></div><div className="marketing-bars"><div className="bar-labels"><span>Reach</span><span>Consider</span><span>Convert</span><span>Retain</span></div><div className="bars"><i style={{ height: "39%" }} /><i style={{ height: "54%" }} /><i style={{ height: "69%" }} /><i style={{ height: "86%" }} /></div><div className="bar-values"><b>24k</b><b>38k</b><b>52k</b><b>67k</b></div></div><div className="marketing-foot"><span><TrendingUp size={14} /> +34.6% this quarter</span><span>Example figures</span></div></div></div></section>

        <section className="section faq-section"><div className="container faq-layout"><div className="faq-intro"><SectionLabel>Good to know</SectionLabel><h2>Questions,<br /><span>answered.</span></h2><p>Still curious? Tell me what you&apos;re working on and I&apos;ll point you in the right direction.</p><ArrowLink href="#contact">Ask me anything</ArrowLink></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={faq.question}><button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span><small>0{index + 1}</small>{faq.question}</span><span className="faq-icon">{openFaq === index ? <X size={17} /> : <PlusIcon />}</span></button>{openFaq === index && <div className="faq-answer"><p>{faq.answer}</p></div>}</div>)}</div></div></section>

        <section className="cta-section"><div className="cta-grid" /><div className="container cta-inner"><SectionLabel light>Let&apos;s make a move</SectionLabel><h2>Ready to build<br /><em>something better?</em></h2><p>Tell me a little about what&apos;s next. I&apos;ll bring a point of view, a plan and a good question or two.</p><a className="button button-coral" href="#contact">Start your project <ArrowRight size={17} /></a><span className="cta-orbit cta-orbit-one" /><span className="cta-orbit cta-orbit-two" /></div></section>

        <section className="section contact-section" id="contact"><div className="container contact-layout"><div className="contact-intro"><SectionLabel>Start a conversation</SectionLabel><h2>Let&apos;s talk<br /><span>about what&apos;s next.</span></h2><p>Share a little about your goals, timeline or even the thing that&apos;s keeping you up at night. I&apos;ll reply as soon as I can.</p><div className="contact-details"><a href={`mailto:${EMAIL}`}><span className="detail-icon"><MessageCircle size={16} /></span><span><small>Email me</small>{EMAIL}</span></a><a href={`tel:+${PHONE}`}><span className="detail-icon"><Compass size={16} /></span><span><small>Call or WhatsApp</small>{PHONE_LABEL}</span></a><div><span className="detail-icon"><Globe2 size={16} /></span><span><small>Based in</small>Working worldwide</span></div></div></div><div className="contact-form-wrap"><form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Work email<input name="email" required type="email" placeholder="you@company.com" /></label></div><div className="form-row"><label>Company<input name="company" placeholder="Company name" /></label><label>What can I help with?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Website</option><option>Online shop</option><option>Mobile app</option><option>Brand & experience</option><option>Growth systems</option><option>Custom software</option></select></label></div><label>Tell me a little about the project<textarea name="details" required placeholder="What are you hoping to make possible?" rows={4} /></label><div className="form-bottom"><span>Opens WhatsApp. Press send there.</span><button className="button button-ink" type="submit">Send project request <Send size={15} /></button></div></form></div></div></section>
      </main>

      <a className="whatsapp-float" href={`https://wa.me/${PHONE}?text=${encodeURIComponent("Hello Syed, I would like a website for my business.")}`} target="_blank" rel="noopener noreferrer" aria-label="Message me on WhatsApp"><MessageCircle size={20} /><span>WhatsApp me</span></a>

      <dialog ref={dialogRef} className="service-dialog" aria-labelledby="service-dialog-title" onClose={() => { setActiveService(null); document.body.style.overflow = ""; }} onClick={(event) => { if (event.target === event.currentTarget) closeService(); }}>
        {activeService && (
          <div className="service-dialog-body">
            <button type="button" className="service-dialog-close" aria-label="Close" onClick={closeService}>×</button>
            <h3 id="service-dialog-title">{activeService.title}</h3>
            <p>{activeService.summary}</p>
            <ul>{activeService.includes.map((item) => <li key={item}>{item}</li>)}</ul>
            <button type="button" className="service-dialog-ask" onClick={askAboutService}>Ask about this service</button>
          </div>
        )}
      </dialog>

      <footer className="site-footer"><div className="container footer-top"><div className="footer-brand"><a className="brand brand-footer" href="#top"><BrandMark /><span className="brand-wordmark">northstar<span>.</span></span></a><p>Digital experiences for businesses ready to move forward.</p></div><div className="footer-column"><span>Explore</span><a href="#services">Services</a><a href="#about">About</a><a href="#work">Design concepts</a><a href="#process">My process</a></div><div className="footer-column"><span>Capabilities</span><a href="#services">Web platforms</a><a href="#services">Brand & UX</a><a href="#services">Growth systems</a><a href="#services">Custom software</a></div><div className="footer-column footer-contact"><span>Start something</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href="#contact">Book a discovery call <ArrowUpRightIcon /></a></div></div><div className="container footer-bottom"><span>© 2026 Northstar · Syed Jawad Ahmed</span><span>Built with intent <span className="footer-star">✦</span></span></div></footer>
    </div>
  );
}

function PlusIcon() {
  return <span className="plus-icon"><i /><i /></span>;
}

function ArrowUpRightIcon() {
  return <ArrowRight size={14} className="arrow-up-right" />;
}
