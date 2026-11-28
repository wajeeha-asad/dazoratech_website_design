"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Menu, X, Code2, Smartphone,
  Search, Boxes, HeartPulse, Truck, ShoppingBag, Palette, Video, Globe2,
  GraduationCap, Factory, Sprout, Landmark, Rocket, Mail, MapPin, Phone,
  Layers3, MoveUpRight, Sparkles
} from "lucide-react";

const services = [
  ["01", "Web experiences", "Web development, WordPress and Shopify experiences built around your business.", Code2],
  ["02", "Apps & platforms", "Mobile applications and custom digital products that make everyday work easier.", Smartphone],
  ["03", "Business systems", "ERP, healthcare, logistics and campus management software for connected operations.", Boxes],
  ["04", "Commerce", "E-commerce experiences that make discovering and buying products feel effortless.", ShoppingBag],
  ["05", "Growth & visibility", "SEO and digital marketing that help the right people find your business.", Search],
  ["06", "Visual identity", "Graphic design and video content that give your brand a recognisable voice.", Palette],
] as const;

const projects = [
  { no:"01", name:"Nature Gulf Garden", type:"Website · UAE", note:"A digital home for a garden and landscaping business.", url:"https://share.google/hKIQ0eunA21ZdmwOr", visual:"garden", label:"LANDSCAPE / UAE" },
  { no:"02", name:"A.S. Electroplating", type:"Website · Lahore", note:"A web presence for an industrial electroplating business.", url:"https://aselectroplatingcompk.netlify.app/home.html", visual:"metal", label:"INDUSTRIAL / PK" },
  { no:"03", name:"Allah Tawakal", type:"Website · Lahore", note:"A business website for plastic electroplating services.", url:"https://allahtawakalplasticelectroplatingpk.netlify.app/", visual:"chrome", label:"MANUFACTURING / PK" },
  { no:"04", name:"Zenor Perfume", type:"E-commerce · Pakistan", note:"A product-led digital experience for a fragrance brand.", url:"https://allahhtawakalcompk.netlify.app/", visual:"scent", label:"FRAGRANCE / COMMERCE" },
  { no:"05", name:"Sujoodly", type:"Android application", note:"A mobile application available on Google Play.", url:"https://play.google.com/store/apps/details?id=com.neonweb.sujoodly.app", visual:"app", label:"MOBILE / ANDROID" },
];

const industries = [
  { name:"Healthcare", detail:"Digital experiences and connected systems for care providers and health-focused organisations.", Icon:HeartPulse, tag:"CARE & WELLNESS" },
  { name:"Logistics & supply chain", detail:"Tools that help teams coordinate movement, operations and the information between them.", Icon:Truck, tag:"MOVEMENT & OPERATIONS" },
  { name:"E-commerce & retail", detail:"Customer-friendly storefronts and shopping experiences designed around products and people.", Icon:ShoppingBag, tag:"COMMERCE" },
  { name:"Manufacturing & ERP", detail:"Practical business software for workflows, production environments and day-to-day operations.", Icon:Factory, tag:"INDUSTRY & SYSTEMS" },
  { name:"Startups & SaaS", detail:"Digital products and web platforms that give new ideas a place to grow.", Icon:Rocket, tag:"PRODUCT & INNOVATION" },
  { name:"Financial services", detail:"Clear, considered digital touchpoints for organisations where trust and usability matter.", Icon:Landmark, tag:"FINANCE" },
  { name:"Education & EdTech", detail:"Websites and management platforms that support learning communities and education teams.", Icon:GraduationCap, tag:"LEARNING" },
  { name:"AgriTech", detail:"Digital tools and accessible experiences for businesses connected to agriculture.", Icon:Sprout, tag:"AGRICULTURE" },
] as const;

const team = [
  { name:"Danish Malik", role:"CEO & Founder", bio:"Leads the studio's direction and brings the founding vision to its work with clients and the team.", focus:"LEADERSHIP & DIRECTION" },
  { name:"Afifa", role:"Co-Founder", bio:"Part of the studio's founding leadership, helping shape the people and ideas behind Dazora Tech.", focus:"CO-FOUNDING TEAM" },
  { name:"Muhammad Zaryab", role:"WordPress Developer & Figma Designer", bio:"Works across website implementation and interface design, connecting the visual direction with the finished experience.", focus:"WEB & UI DESIGN" },
  { name:"Haider Ali", role:"Full Stack Developer", bio:"Works across front-end and back-end development to bring complete web applications and features together.", focus:"FULL-STACK DEVELOPMENT" },
  { name:"Waleed Ahmed", role:"Web Developer", bio:"Builds and refines web experiences, helping turn design and requirements into working websites.", focus:"WEB DEVELOPMENT" },
  { name:"Sana", role:"Graphic Designer & Social Media Marketing", bio:"Brings visual communication and social content together to help brands present themselves consistently.", focus:"DESIGN & SOCIAL" },
  { name:"Muhammad Naqeeb", role:"Graphic Designer", bio:"Creates visual assets that support a brand's identity and make its communication more recognisable.", focus:"VISUAL DESIGN" },
];

const socials = [
  ["Instagram","https://www.instagram.com/dazoratech/"],
  ["Facebook","https://www.facebook.com/share/1Eww5Eb9z3/"],
  ["LinkedIn","https://www.linkedin.com/in/dazora-tech-417907427/"],
  ["X","https://x.com/dazoratech"], ["TikTok","https://www.tiktok.com/@dazoratech"],
];

function BrandMark() {
  return <img className="brand-symbol" src="/dazora-mark-clean.webp" alt="Dazora Tech symbol" />;
}

function Reveal({ children, className="" }: {children: React.ReactNode; className?: string}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : {opacity:0,y:28}} whileInView={reduced ? undefined : {opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.7,ease:"easeOut"}}>{children}</motion.div>;
}

function Heading({eyebrow,title,copy,light=false}:{eyebrow:string;title:React.ReactNode;copy?:string;light?:boolean}) {
  return <div className={`section-heading ${light?"heading-light":""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>;
}

export default function Home() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [activeProject,setActiveProject]=useState(0);
  const close=()=>setMenuOpen(false);
  return <main>
    <div className="topline"><span>INDEPENDENT DIGITAL STUDIO</span><span>ISLAMABAD, PK <i/> WORKING WORLDWIDE</span></div>
    <header className="header">
      <a className="brand" href="#home" aria-label="Dazora Tech home" onClick={close}><img className="brand-symbol brand-symbol-header" src="/dazora-mark-clean.webp" alt="" /><span className="brand-wordmark">DAZORA TECH</span></a>
      <button className="menu-button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?"nav nav-open":"nav"}>{[["Work","#work"],["Expertise","#expertise"],["Studio","#studio"],["Contact","#contact"]].map(([n,h])=><a key={n} href={h} onClick={close}>{n}</a>)}<a className="nav-contact" href="#contact" onClick={close}>Start a project <ArrowUpRight size={15}/></a></nav>
    </header>

    <section className="hero hero-v2" id="home">
      <div className="hero-left hero-copy">
        <div className="hero-index"><span>INDEPENDENT DIGITAL STUDIO</span><span>ISLAMABAD · WORLDWIDE</span></div>
        <motion.div className="hero-message" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
          <p className="hero-overline"><span/> STRATEGY · DESIGN · TECHNOLOGY</p>
          <h1>Make your<br/>next move<br/><em>matter.</em></h1>
          <p className="hero-description">We design and build digital experiences, software and business systems that turn ambitious ideas into meaningful progress.</p>
          <div className="hero-actions"><a href="#contact" className="hero-primary">Start a project <ArrowUpRight size={16}/></a><a href="#work" className="hero-secondary">Explore our work <ArrowRight size={15}/></a></div>
        </motion.div>
        <div className="hero-foot"><span>WEB / APPS / BUSINESS SYSTEMS / DIGITAL GROWTH</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
      <div className="hero-right hero-visual">
        <div className="hero-visual-glow"/>
        <div className="hero-visual-grid"/>
        <div className="visual-orbit visual-orbit-one"/><div className="visual-orbit visual-orbit-two"/>
        <div className="visual-brand"><BrandMark/><span>DAZORA<br/><b>TECH</b></span></div>
        <div className="visual-label visual-label-top">IDEAS INTO EXPERIENCES <i/></div>
        <div className="workflow-card workflow-intake"><span className="workflow-icon"><Sparkles size={18}/></span><div><small>01 / DISCOVER</small><strong>A clearer direction</strong><p>Understand the goal and map the next move</p></div><span className="workflow-status">01</span></div>
        <div className="workflow-card workflow-design"><span className="workflow-icon"><Layers3 size={18}/></span><div><small>02 / DESIGN & BUILD</small><strong>Made to work beautifully</strong><p>Thoughtful design meets reliable technology</p></div><span className="workflow-status">02</span></div>
        <div className="workflow-card workflow-launch"><span className="workflow-icon"><Rocket size={18}/></span><div><small>03 / LAUNCH</small><strong>Ready for what's next</strong><p>A digital foundation built to grow</p></div><span className="workflow-status">03</span></div>
        <span className="visual-side-note">THINK / DESIGN / BUILD / GROW</span>
      </div>
    </section>
    <section className="capability-strip"><div className="capability-intro">WHAT WE BRING TO THE TABLE</div><div className="capability-items"><span>Web experiences</span><i/><span>Apps & platforms</span><i/><span>Business systems</span><i/><span>Commerce</span><i/><span>Digital growth</span></div></section>

    <section className="manifesto"><span className="eyebrow">A BETTER KIND OF DIGITAL PARTNER</span><p>Good technology should feel <span>simple.</span><br/>Great design should make it <span>memorable.</span></p><a href="#studio">Get to know us <ArrowUpRight size={16}/></a></section>

    <section className="work-section section-pad" id="work">
      <div className="section-wrap"><div className="work-head"><Reveal><Heading eyebrow="02 / SELECTED WORK" title={<>Proof in the<br/><i>projects.</i></>} copy="A selection of digital work shared with us. We’re preparing richer case studies and project imagery as those assets become available."/></Reveal><span className="work-count">05 <small>PROJECTS</small></span></div>
      <div className="project-carousel" aria-label="Selected projects">
        <div className="project-carousel-top">
          <span className="project-carousel-hint">SELECT A PROJECT TO EXPLORE</span>
          <div className="project-carousel-controls">
            <span className="project-carousel-count"><b>{String(activeProject+1).padStart(2,"0")}</b> / {String(projects.length).padStart(2,"0")}</span>
            <button type="button" className="project-carousel-arrow" aria-label="Previous project" onClick={()=>setActiveProject((v)=>(v-1+projects.length)%projects.length)}><ArrowLeft size={18}/></button>
            <button type="button" className="project-carousel-arrow" aria-label="Next project" onClick={()=>setActiveProject((v)=>(v+1)%projects.length)}><ArrowRight size={18}/></button>
          </div>
        </div>
        <div className="project-carousel-viewport">
          <div className="project-carousel-track" style={{transform:`translateX(calc(var(--project-step) * -${activeProject}))`}}>
            {projects.map((p,i)=><article key={p.no} className={`slide-project slide-project-${i+1} ${i===activeProject?"is-active":""}`}>
              <a href={p.url} target="_blank" rel="noreferrer" className="slide-project-link">
                <div className={`slide-project-art art-${p.visual}`}>
                  <span className="art-label">{p.label}</span><span className="art-number">{p.no}</span>
                  <div className="art-object">{p.visual==="garden"?<><i/><b/><span/></>:p.visual==="metal"?<strong>AS<span> / </span></strong>:p.visual==="chrome"?<strong>AT</strong>:p.visual==="scent"?<strong>ZENOR</strong>:<strong>سُجُود<br/><small>SUJOODLY</small></strong>}</div>
                  <span className="slide-project-visit">VIEW PROJECT <ArrowUpRight size={15}/></span>
                </div>
                <div className="slide-project-meta"><div><span>{p.type}</span><h3>{p.name}</h3><p>{p.note}</p></div><span className="slide-project-number">{p.no}</span></div>
              </a>
            </article>)}
          </div>
        </div>
        <div className="project-carousel-progress" aria-hidden="true"><span style={{width:`${((activeProject+1)/projects.length)*100}%`}}/></div>
      </div>
      <div className="private-note"><div><span className="eyebrow">IN DEVELOPMENT</span><h3>Behind-the-scenes systems.</h3></div><p>KYMC Complex — hospital management system<br/>Science Star Academy — campus management system<br/><small>Both are not publicly live; details will be shared when approved.</small></p></div>
      </div>
    </section>

    <section className="expertise-section section-pad expertise-v2" id="expertise"><div className="section-wrap">
      <div className="expertise-top"><Reveal><Heading eyebrow="03 / OUR CAPABILITIES" title={<>The right tools.<br/><i>The right thinking.</i></>} copy="From the first sketch to the final line of code, we bring strategy, creativity and engineering together to solve real business needs."/></Reveal><span className="expertise-side-note">BUILT AROUND<br/>YOUR NEXT MOVE ↗</span></div>
      <div className="service-grid">{services.map(([n,t,d,Icon])=><Reveal key={n} className="service-card"><div className="service-card-top"><span>{n} / CAPABILITY</span><span className="service-icon"><Icon size={20}/></span></div><h3>{t}</h3><p>{d}</p><a href="#contact">Let's build <ArrowUpRight size={15}/></a></Reveal>)}</div>
    </div></section>

    <section className="industries section-pad"><div className="section-wrap"><div className="industry-head"><Reveal><Heading eyebrow="04 / WHO WE HELP" title={<>Different worlds.<br/><i>One clear approach.</i></>} copy="We work across industries, adapting the technology to the people and processes behind each business."/></Reveal><span className="industry-aside">CURIOUS BY NATURE.<br/>PRACTICAL BY DESIGN.</span></div><div className="industry-grid">{industries.map(({name,detail,Icon,tag},i)=><article className="industry-card" key={name}><div className="industry-card-top"><span>0{i+1} / INDUSTRY</span><Icon size={22}/></div><div className="industry-card-copy"><span>{tag}</span><h3>{name}</h3><p>{detail}</p></div><div className="industry-card-bottom"><span>BUILT AROUND REAL NEEDS</span><ArrowUpRight size={17}/></div></article>)}</div></div></section>

    <section className="studio-section section-pad" id="studio"><div className="section-wrap studio-layout"><Reveal className="studio-art"><div className="studio-orbit orbit-one"/><div className="studio-orbit orbit-two"/><div className="studio-logo"><BrandMark/></div><span className="studio-date">JULY 2022 — THE BEGINNING</span><span className="studio-coord">ISLAMABAD / PAKISTAN</span></Reveal><Reveal className="studio-copy"><Heading eyebrow="05 / THE STUDIO" title={<>Started with curiosity.<br/><i>Growing with purpose.</i></>}/><p className="studio-lead">Dazora Tech began in July 2022, when founder Danish Malik was still a student with a passion for technology, creativity and web development.</p><p>One portfolio website opened the door to professional work. An early project for Allah Tawakal Plastic Electroplating in Lahore became an important milestone. From an individual beginning, the vision grew into a team spanning development, design and digital marketing.</p><p>Today, the ambition is to help businesses build a stronger digital presence through thoughtful, reliable technology.</p><div className="studio-values"><div><strong>2022</strong><span>Founded</span></div><div><strong>Islamabad</strong><span>Based in Pakistan</span></div><div><strong>Worldwide</strong><span>Open outlook</span></div></div></Reveal></div></section>

    <section className="people-section section-pad"><div className="section-wrap"><div className="people-heading"><Reveal><Heading eyebrow="06 / THE PEOPLE" title={<>Different strengths.<br/><i>Shared ambition.</i></>} copy="A team bringing leadership, development, design and marketing together."/></Reveal><span className="people-caption">THE PEOPLE BEHIND<br/>THE PIXELS & CODE.</span></div><div className="people-grid">{team.map(({name,role,bio,focus},i)=><article className="person person-profile" key={name}><div className="person-topline"><span className="person-no">0{i+1} / TEAM</span><span className="person-focus">{focus}</span></div><div className="person-identity"><div className="person-mark">{name.split(" ").map(x=>x[0]).join("").slice(0,2)}</div><div><h3>{name}</h3><p className="person-role">{role}</p></div></div><p className="person-bio">{bio}</p><span className="person-accent"><i/></span></article>)}</div></div></section>

    <section className="belief-section section-pad"><div className="section-wrap belief-layout"><Reveal><Heading eyebrow="07 / WHAT GUIDES US" title={<>Build for today.<br/><i>Think beyond it.</i></>} copy="We believe useful software should solve a real problem today and remain dependable as a business grows."/></Reveal><div className="belief-content"><article><span>OUR VISION / 01</span><h3>Earn trust.<br/>Worldwide.</h3><p>To become the most trusted software studio for ambitious companies worldwide — known for quality, reliability, and the ability to turn complex ideas into elegant, scalable products.</p></article><article><span>OUR MISSION / 02</span><h3>Build software<br/>that lasts.</h3><p>We combine technical excellence with a deep understanding of business needs, delivering systems that reduce friction, drive growth, and earn trust over time.</p></article></div></div></section>

    <section className="contact-section section-pad" id="contact"><div className="section-wrap contact-layout"><Reveal><span className="eyebrow">08 / HAVE SOMETHING IN MIND?</span><h2>Let's make<br/><i>it real.</i></h2><p>Tell us what you’re imagining. We’ll help you find a thoughtful way to bring it to life.</p><a className="contact-cta" href="https://wa.me/923348815028" target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight/></a></Reveal><div className="contact-info"><a href="mailto:dazoratech@gmail.com"><Mail/><span><small>EMAIL</small>dazoratech@gmail.com</span><ArrowUpRight/></a><a href="https://wa.me/923348815028" target="_blank" rel="noreferrer"><Phone/><span><small>CALL / WHATSAPP</small>+92 334 8815028</span><ArrowUpRight/></a><a href="https://maps.app.goo.gl/fTS7fmYQNBqiDED28" target="_blank" rel="noreferrer"><MapPin/><span><small>LOCATION</small>Islamabad, Pakistan</span><ArrowUpRight/></a></div></div></section>
    <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#home"><img className="brand-symbol brand-symbol-header" src="/dazora-mark-clean.webp" alt="" /><span className="brand-wordmark">DAZORA TECH</span></a><p>Started in 2022. Growing through creativity.<br/>Building through technology.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2026 Dazora Tech. All rights reserved.</span><div>{socials.map(([name,url])=><a key={name} href={url} target="_blank" rel="noreferrer">{name}<MoveUpRight size={12}/></a>)}</div><span>ISLAMABAD · PAKISTAN</span></div></footer>
  </main>;
}
