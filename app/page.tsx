import Image from "next/image";
import { ArrowRight, ArrowUpRight, BarChart3, Check, ChevronDown, Handshake, MousePointer2, ShieldCheck, Target, TrendingUp, Users, Workflow, Building2, Filter, BadgeCheck } from "lucide-react";
import ContactForm from "./ui/contact-form";

const services = [
  { icon: Users, title: "Lead", sub: "Generation" },
  { icon: BarChart3, title: "Performance", sub: "Marketing" },
  { icon: Handshake, title: "Strategic", sub: "Partnerships" },
  { icon: Target, title: "Customer", sub: "Acquisition" },
  { icon: TrendingUp, title: "Business", sub: "Growth" },
  { icon: MousePointer2, title: "Data-Driven", sub: "Solutions" },
];
const industries = [
  { title: "Home Services", image: "/images/home-services.jpg" },
  { title: "Personal Loans", image: "/images/personal-finance.jpg" },
  { title: "Insurance", image: "/images/insurance.jpg" },
  { title: "Business Funding", image: "/images/business-funding.jpg" },
  { title: "More Industries", image: "/images/customer-service.jpg" },
];
const process = [
  { icon: Users, title: "1. Attract", text: "Reach relevant audiences" },
  { icon: Filter, title: "2. Qualify", text: "Understand intent and fit" },
  { icon: BadgeCheck, title: "3. Connect", text: "Create meaningful connections" },
  { icon: TrendingUp, title: "4. Grow", text: "Learn and optimize" },
];
export default function Home() {
 return <main className="bg-white text-[#10213d]">
  <header className="site-header"><div className="wrap nav-wrap">
   <a href="#home" className="brand"><span className="brand-mark">↗</span><span>OPTION<span className="orange">LEAD</span><small>LLC</small></span></a>
   <nav className="main-nav"><a href="#home">Home</a><a href="#about">About Us</a><a href="#solutions">Our Solutions <ChevronDown size={13}/></a><a href="#industries">Industries We Serve <ChevronDown size={13}/></a><a href="#approach">Our Approach</a><a href="#partners">Partners</a><a href="#contact">Contact Us</a></nav>
   <a href="#contact" className="nav-cta">Partner With Us <ArrowRight size={15}/></a>
  </div></header>
  <section id="home" className="hero">
   <Image src="/images/hero-team.jpg" alt="Business professionals collaborating around a laptop" fill priority className="hero-photo" sizes="100vw" />
   <div className="hero-shade"/><div className="wrap hero-inner"><div className="hero-copy"><div className="kicker">OPTION LEAD LLC <i/></div><h1>Turn the Right<br/>Connections into<br/><span>Real Growth.</span></h1><p>Premium Lead Generation &amp; Performance Marketing<br className="wide-break"/> for a stronger, more profitable tomorrow.</p><div className="hero-buttons"><a className="pill orange-pill" href="#solutions">Explore Our Solutions <ArrowRight size={16}/></a><a className="pill outline-pill" href="#about">Learn More</a></div></div><div className="hero-chart"><div className="chart-bars"><i/><i/><i/><i/><i/></div><TrendingUp size={64}/></div></div>
  </section>
  <section className="service-strip wrap" id="solutions">{services.map((s)=>{const Icon=s.icon;return <a className="service-tile" href="#contact" key={s.title}><Icon size={29}/><strong>{s.title}<br/>{s.sub}</strong></a>})}</section>
  <section id="about" className="about-section"><div className="about-photo"><Image src="/images/new-york.jpg" alt="New York City skyline at sunset" fill sizes="50vw"/></div><div className="about-content"><div className="kicker">ABOUT OPTION LEAD LLC <i/></div><h2>A Performance Marketing<br/>Company Built for Growth</h2><p>Option Lead LLC is a US-based lead generation and performance marketing company, focused on delivering high-quality, qualified leads to help businesses grow. We combine smart strategies, advanced technology, and a results-driven approach to connect brands with the right audience.</p><a href="#approach" className="small-orange">Know More About Us <ArrowRight size={14}/></a></div><ul className="about-points">{["High-Quality Leads","Transparent Process","Measurable Results","Long-Term Partnerships"].map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul></section>
  <section id="industries" className="industry-section"><div className="wrap"><div className="center-kicker">INDUSTRIES WE SERVE</div><h2>Tailored Solutions for Multiple Industries</h2><div className="industry-grid">{industries.map((item)=><a href="#contact" className="industry-card" key={item.title}><Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 50vw, 20vw"/><span>{item.title}</span></a>)}</div></div></section>
  <section id="approach" className="approach-section wrap"><div className="approach-intro"><div className="kicker">OUR APPROACH <i/></div><h2>Smart Strategy.<br/>Real Results.</h2><p>We use a thoughtful, data-informed approach to reach relevant audiences and build high-intent opportunities through multi-channel marketing.</p><a href="#contact" className="small-orange">Our Process <ArrowRight size={14}/></a></div><div className="process-grid">{process.map((p,i)=>{const Icon=p.icon;return <div className="process-item" key={p.title}><div className="process-icon"><Icon size={30}/></div><h3>{p.title}</h3><p>{p.text}</p>{i!==3&&<ArrowRight className="process-arrow" size={27}/>}</div>})}</div></section>
  <section id="partners" className="partner-banner"><div className="partner-image"><Image src="/images/partnership.jpg" alt="Business partners shaking hands" fill sizes="50vw"/></div><div className="partner-copy"><div className="kicker">PARTNERSHIPS <i/></div><h2>Let’s Grow Together</h2><p>Whether you’re an advertiser or a publisher, Option Lead LLC is ready to explore a performance-driven partnership.</p><a href="#contact" className="pill orange-pill">Become a Partner <ArrowRight size={15}/></a></div></section>
  <section className="trust-section wrap"><div><div className="kicker">OUR COMMITMENT</div><h2>Built on Trust.<br/>Focused on Growth.</h2></div><div className="trust-copy"><ShieldCheck size={45}/><p>We value clear communication, responsible marketing practices, and long-term relationships. Our goal is to create partnerships where expectations are understood and progress can be measured.</p></div><div className="trust-card"><h3>Get in Touch</h3><p>Have a question or want to partner with us? Send us a message and we’ll be in touch.</p><a href="#contact" className="small-orange">Contact Us <ArrowRight size={14}/></a></div></section>
  <section id="contact" className="contact-section"><div className="wrap contact-wrap"><div><div className="kicker">CONTACT OPTION LEAD LLC</div><h2>Let’s Start a<br/><span>Conversation.</span></h2><p>Tell us about your business goals and partnership interests. Our team will review your inquiry and get back to you.</p><div className="contact-note"><Building2 size={19}/> Option Lead LLC · New Jersey, United States</div></div><ContactForm/></div></section>
  <footer className="footer"><div className="wrap"><div className="footer-top"><a href="#home" className="brand footer-brand"><span className="brand-mark">↗</span><span>OPTION<span className="orange">LEAD</span><small>LLC</small></span></a><nav><a href="#about">About Us</a><a href="#solutions">Our Solutions</a><a href="#industries">Industries We Serve</a><a href="#approach">Our Approach</a><a href="#partners">Partners</a><a href="#contact">Contact Us</a></nav></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Option Lead LLC. All rights reserved.</span><span><a href="/privacy">Privacy Policy</a><b>|</b><a href="/terms">Terms &amp; Conditions</a></span></div></div></footer>
 </main>
}
