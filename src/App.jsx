import Globe from './Globe.jsx'
import Services from './Services.jsx'
import Uploads from './Uploads.jsx'
import { useState, useEffect } from 'react'
const hero = `${import.meta.env.BASE_URL}hero.jpg`
const about = `${import.meta.env.BASE_URL}about.jpg`
const desk = `${import.meta.env.BASE_URL}desk.jpg`
const lab = `${import.meta.env.BASE_URL}lab.jpg`
const f1 = `${import.meta.env.BASE_URL}f1.jpg`
const f2 = `${import.meta.env.BASE_URL}f2.jpg`
const f3 = `${import.meta.env.BASE_URL}f3.jpg`
const f4 = `${import.meta.env.BASE_URL}f4.jpg`
const f5 = `${import.meta.env.BASE_URL}f5.jpg`

import {
  ArrowRight, ArrowUpRight, Menu, X, Sun, Moon, Mail, Phone,
  MapPin, Github, Linkedin, MessageCircle, Code2, Database,
  MonitorCog, Palette, Printer, Network, GraduationCap, BriefcaseBusiness,
  Award, BookOpen, ExternalLink, Send, ChevronRight, Sparkles
} from 'lucide-react'

const copy = {
  en: {
    nav: ['Home','About','Skills','Projects','Services','Education','Experience','Research','CV','Contact'],
    role: 'ASPIRING SOFTWARE DEVELOPER',
    tagline: 'Technology Innovator | Problem Solver | Future Leader',
    intro: 'I build practical technology solutions, support digital operations, and keep learning through real-world projects.',
    hire: 'Hire Me', work: 'View My Work', scroll: 'Scroll to explore',
    eyebrow: 'WELCOME TO MY DIGITAL SPACE',
    aboutTitle: 'A curious mind. A practical builder. A lifelong learner.',
    about: 'I am a Computer Science student at William V.S. Tubman University, an aspiring software developer, and the co-founder and manager of Modern Technology Computer Lab in Harper City, Liberia. My journey combines academic learning with hands-on technology support, entrepreneurship, research activities, and software projects.',
    about2: 'I am motivated by the opportunity to use technology to solve practical problems, create useful digital experiences, and open new opportunities for people and businesses.',
    skillsTitle: 'Skills & Expertise',
    skillsSub: 'A growing toolkit shaped by study, practice, and hands-on experience.',
    projectsTitle: 'Selected Projects',
    projectsSub: 'A selection of practical work, collaborative development, and technical documentation.',
    journeyTitle: 'My Journey',
    journeySub: 'Every milestone is part of a continuing story of learning, building, and growth.',
    servicesTitle: 'Services & Expertise',
    servicesSub: 'Practical services available today, alongside areas of developing expertise.',
    researchTitle: 'Research & Technical Work',
    researchSub: 'Documenting investigations, technical learning, and research activities.',
    contactTitle: 'Let’s build something useful.',
    contactSub: 'Have a project, opportunity, or question? Get in touch.',
    send: 'Prepare Email', footer: 'Built with purpose. Growing through technology.',
    featured: 'FEATURED WORK', currently: 'CURRENTLY LEARNING & BUILDING',
    inProgress: 'In Progress', completed: 'Completed', planned: 'Developing expertise'
  },
  fr: {
    nav: ['Accueil','À propos','Compétences','Projets','Services','Formation','Expérience','Recherche','CV','Contact'],
    role: 'DÉVELOPPEUR LOGICIEL EN DEVENIR',
    tagline: 'Innovateur technologique | Résolveur de problèmes | Futur leader',
    intro: 'Je crée des solutions technologiques pratiques, soutiens les opérations numériques et continue d’apprendre grâce à des projets réels.',
    hire: 'Me contacter', work: 'Voir mes projets', scroll: 'Défiler pour explorer',
    eyebrow: 'BIENVENUE DANS MON ESPACE NUMÉRIQUE',
    aboutTitle: 'Un esprit curieux. Un bâtisseur pratique. Un apprenant permanent.',
    about: 'Je suis étudiant en informatique à William V.S. Tubman University, développeur logiciel en devenir et cofondateur et gestionnaire de Modern Technology Computer Lab à Harper City, au Liberia. Mon parcours associe apprentissage académique, assistance technologique, entrepreneuriat, recherche et projets logiciels.',
    about2: 'Je suis motivé par la possibilité d’utiliser la technologie pour résoudre des problèmes concrets, créer des expériences numériques utiles et ouvrir de nouvelles possibilités.',
    skillsTitle: 'Compétences et expertise',
    skillsSub: 'Un ensemble de compétences en évolution, nourri par les études et la pratique.',
    projectsTitle: 'Projets sélectionnés',
    projectsSub: 'Des réalisations pratiques, du développement collaboratif et des rapports techniques.',
    journeyTitle: 'Mon parcours',
    journeySub: 'Chaque étape fait partie d’une histoire continue d’apprentissage et de progrès.',
    servicesTitle: 'Services et expertise',
    servicesSub: 'Services actuels et domaines d’expertise en développement.',
    researchTitle: 'Recherche et travaux techniques',
    researchSub: 'Études, apprentissages techniques et activités de recherche.',
    contactTitle: 'Construisons quelque chose d’utile.',
    contactSub: 'Un projet, une opportunité ou une question ? Contactez-moi.',
    send: 'Préparer un e-mail', footer: 'Construire avec intention. Grandir grâce à la technologie.',
    featured: 'TRAVAUX EN VEDETTE', currently: 'APPRENTISSAGE ET CRÉATION',
    inProgress: 'En cours', completed: 'Terminé', planned: 'Expertise en développement'
  }
}

const skills = [
  { name: 'HTML & CSS', level: 'Web foundations', icon: Code2 },
  { name: 'Java programming', level: 'Programming', icon: Code2 },
  { name: 'MySQL & database design', level: 'Database management', icon: Database },
  { name: 'Computer support', level: 'Troubleshooting & maintenance', icon: MonitorCog },
  { name: 'Graphic design', level: 'Visual communication', icon: Palette },
  { name: 'Printer maintenance', level: 'Installation & support', icon: Printer },
  { name: 'Networking & internet', level: 'Connectivity support', icon: Network },
  { name: 'Microsoft Office', level: 'Word, Excel & PowerPoint', icon: BriefcaseBusiness }
]

const projects = [
  {
    number: '01', name: 'Scan2Recharge', type: 'SOLO APPLICATION',
    desc: 'A mobile scratch-card scanning and recharge application. It scans card details and submits the PIN to a separate airtime-loading service for processing.',
    stack: 'HTML · CSS · JavaScript · MySQL', status: 'Completed', icon: '↗'
  },
  {
    number: '02', name: 'LetLearnTogether', type: 'COLLABORATIVE UNIVERSITY PROJECT',
    desc: 'A collaborative learning platform. My contribution focuses on database design and implementation, including MySQL tables, relationships, queries, ERD, and documentation.',
    stack: 'MySQL · MySQL Workbench · Database Design', status: 'In Progress', icon: '↗',
    link: 'https://letlearntogether.com'
  },
  {
    number: '03', name: 'Operating System Audit Report', type: 'INDIVIDUAL TECHNICAL REPORT',
    desc: 'A completed audit of a university lab computer, examining system configuration, processes, memory, file systems, security, and virtualization.',
    stack: 'Windows 11 · VirtualBox · Ubuntu · OS Concepts', status: 'Completed', icon: '↗'
  }
]

const milestones = [
  ['2020','Educational foundation','Graduated from Cape Palmas High School.'],
  ['2021','University journey','Began Computer Science studies at William V.S. Tubman University. Currently a junior; expected graduation 2029.'],
  ['2021','Entrepreneurship','Co-founded Modern Technology Computer Lab in Harper City.'],
  ['2021–2022','Professional training','Completed training at ModenTech Computer Institute.'],
  ['2023','National experience','Worked with Liberia’s National Elections Commission in technical support and voter-roll calling.'],
  ['2025','Professional development','Completed a Graphic Design Certificate with CICO Network, with a focus on AI models.'],
  ['2026','Building and documenting','Developed Scan2Recharge and completed an Operating System Audit Report; continued collaborative work on LetLearnTogether.']
]

const services = [
  ['Printing & document services','Printing, photocopying, scanning, typing, binding, and laminating.'],
  ['Passport photos & ID cards','Photo services and ID card production.'],
  ['Graphic design & branding','Design support for business and personal communication.'],
  ['Computer support','Computer maintenance, software installation, and troubleshooting.'],
  ['Web & software development','A developing area of expertise, available subject to project scope.'],
  ['Database design','Database planning, MySQL implementation, and documentation.']
]

function SectionHeading({ eyebrow, title, subtitle }) {
  return <div className="section-heading">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
}

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [lang, setLang] = useState('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = copy[lang]
  useEffect(() => {
    const els = document.querySelectorAll('.section-heading, .skill-card, .project-card, .timeline-item, .service-card, .research-card, .about-grid > *, .shot')
    const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add('seen'); io.unobserve(x.target) } }), { threshold: .12 })
    els.forEach((el, i) => { el.style.setProperty('--d', `${(i % 4) * 90}ms`); el.classList.add('reveal'); io.observe(el) })
    return () => io.disconnect()
  }, [])
  const navIds = ['home','about','skills','projects','services','education','experience','research','cv','contact']
  const email = 'doealbertdt@gmail.com'
  const phone = '+231880642115'
  const whatsapp = '231880642115'

  function prepareEmail(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(data.get('subject') || 'Portfolio inquiry')
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <div className={`site ${theme}`}>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Albert Doe home"><span className="brand-mark">AD</span><span>ALBERT<span className="gold"> DOE</span><small>TECHNOLOGY · INNOVATION · GROWTH</small></span></a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {t.nav.map((label, i) => <a key={navIds[i]} href={`#${navIds[i]}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => { const next = lang === 'en' ? 'fr' : 'en'; setLang(next); document.documentElement.lang = next }} aria-label="Change language">{lang === 'en' ? 'FR' : 'EN'}</button>
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <a className="button button-small" href="#contact">{t.hire} <ArrowUpRight size={15}/></a>
          <button className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <span className="eyebrow"><span className="pulse"/> {t.eyebrow}</span>
            <p className="role">{t.role}</p>
            <h1>ALBERT<br/><span className="outline">DOE.</span></h1>
            <p className="tagline">{t.tagline}</p>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions"><a className="button" href="#contact">{t.hire} <ArrowUpRight size={17}/></a><a className="button button-ghost" href="#projects">{t.work} <ArrowRight size={17}/></a></div>
            <div className="hero-meta"><span><MapPin size={14}/> Harper City, Liberia</span><span><span className="availability-dot"/> Open to opportunities</span></div>
          </div>
          <div className="hero-visual">
            <Globe/>
            <div className="portrait-frame">
              <img className="portrait-photo" src={hero} alt="Albert Doe"/>
              <div className="frame-corner top-left"/><div className="frame-corner bottom-right"/>
            </div>
            <div className="floating-note"><Sparkles size={16}/><span>Learning. Building.<br/><b>Moving forward.</b></span></div>
            <div className="vertical-label">TECHNOLOGY INNOVATOR · LIBERIA</div>
          </div>
          <a href="#about" className="scroll-cue">{t.scroll}<span/></a>
        </section>

        <section id="about" className="section section-wrap">
          <SectionHeading title={t.aboutTitle}/>
          <div className="about-grid">
            <div className="about-lead"><span className="big-quote">“</span><p>{t.about}</p></div>
            <div className="about-detail"><img className="about-photo" src={about} alt="Portrait of Albert Doe"/><p>{t.about2}</p><div className="mini-stats"><div><b>2021</b><span>University journey began</span></div><div><b>2021</b><span>Co-founded Modern Technology</span></div><div><b>3</b><span>Featured projects</span></div></div><a className="text-link" href="#education">Explore my journey <ArrowRight size={16}/></a></div>
          </div>
        </section>

        <section id="skills" className="section section-wrap section-tint">
          <SectionHeading title={t.skillsTitle} subtitle={t.skillsSub}/>
          <div className="skills-grid">{skills.map((s, i) => { const Icon = s.icon; return <article className="skill-card" key={s.name}><span className="skill-index">0{i+1}</span><Icon size={23}/><h3>{s.name}</h3><p>{s.level}</p></article> })}</div>
          <p className="small-note">Skills reflect the experience and training described in my current CV. Proficiency levels are not represented as percentages.</p>
        </section>

        <section id="projects" className="section section-wrap">
          <SectionHeading title={t.projectsTitle} subtitle={t.projectsSub}/>
          <div className="project-list">{projects.map((p) => <article className="project-card" key={p.number}><div className="project-number">{p.number}</div><div className="project-content"><span className="eyebrow">{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p><div className="tag-list">{p.stack.split(' · ').map(x => <span key={x}>{x}</span>)}</div><details><summary>Case study</summary><dl><dt>Problem</dt><dd>[Add: the need this addressed]</dd><dt>Approach</dt><dd>[Add: key decisions and your role]</dd><dt>Outcome</dt><dd>[Add: verified result or lesson learned]</dd></dl></details></div><div className="project-side"><span className={`status ${p.status === 'Completed' ? 'done' : ''}`}>{p.status}</span>{p.link ? <a href={p.link} target="_blank" rel="noreferrer" className="round-link" aria-label={`Visit ${p.name}`}><ArrowUpRight/></a> : null}</div></article>)}</div>
        </section>

        <section id="journey" className="section section-wrap section-tint">
          <SectionHeading title={t.journeyTitle} subtitle={t.journeySub}/>
          <div className="journey-grid">{[['education', t.nav[5], [0,1,3,5]], ['experience', t.nav[6], [2,4,6]]].map(([id, title, idx]) => <div className="journey-col" id={id} key={id}><h3>{title}</h3><ol>{idx.map(i => { const [year, name, text] = milestones[i]; return <li key={name}><time>{year}</time><h4>{name}</h4><p>{text}</p></li> })}</ol></div>)}</div>
        </section>

        <section className="section section-wrap">
          <SectionHeading eyebrow="GALLERY" title="At work and in design."/>
          <div className="gallery">{[[desk,'At a desk with a printer'],[lab,'In a computer lab'],[f1,'Fellowship celebration flyer'],[f2,'Memorial flyer'],[f3,'Graduation programme poster'],[f4,'Graduation congratulations flyer'],[f5,'Savings club invitation']].map(([src, alt]) => <figure className="shot" key={alt}><img src={src} alt={alt} loading="lazy"/><figcaption>{alt}</figcaption></figure>)}</div>
        </section>

        <Uploads/>

        <section id="services" className="section section-wrap">
          <SectionHeading title={t.servicesTitle} subtitle={t.servicesSub}/>
          <Services services={services} whatsapp={whatsapp}/>
          <p className="small-note">Service availability and project scope are confirmed individually. Developing expertise is not presented as an established commercial service.</p>
        </section>

        <section id="research" className="section section-wrap section-tint">
          <SectionHeading title={t.researchTitle} subtitle={t.researchSub}/>
          <div className="research-grid">
            <article className="research-card"><BookOpen/><span className="eyebrow">COMPLETED TECHNICAL REPORT</span><h3>Operating System Audit of a Lab Machine</h3><p>An individual technical audit covering system profile, processes, memory, file systems, security checks, and virtualization.</p><span className="status done">Completed · 2026</span></article>
            <article className="research-card"><Database/><span className="eyebrow">SURVEY PROJECT</span><h3>Mobile Money Fraud Survey</h3><p>A user questionnaire developed to explore experiences and perspectives relating to mobile money fraud, with responses organized for analysis.</p><span className="status">Research activity</span></article>
            <article className="research-card"><h3>Rising Phoenix Scholars</h3><p>Founder of an academic research initiative at William V.S. Tubman University that brings students together for research, academic writing and publication.</p></article>
            <article className="research-card"><h3>Publications</h3><p>[Placeholder: no publications listed yet. Add title, venue, year and link.]</p></article>
          </div>
        </section>

        <section className="section section-wrap">
          <SectionHeading title="Built through trust and collaboration." subtitle="A dedicated testimonials area will be added as verified recommendations are received and approved."/>
          <div className="testimonial-placeholder"><Award size={28}/><p>Recommendations from lecturers, clients, colleagues, and professional collaborators will appear here with their permission.</p></div>
        </section>

        <section className="section section-wrap blog-preview">
          <div><span className="eyebrow">08 / IDEAS & PERSPECTIVES</span><h2>Blog & Insights</h2><p>Notes on software development, technology, research, entrepreneurship, and lessons from building practical solutions.</p></div>
          <span className="coming-soon">ARTICLES COMING SOON</span>
        </section>

        <section id="cv" className="section section-wrap"><div className="cv-box"><div><h2>Curriculum vitae</h2><p>Education, experience, skills, research and training (PDF).</p></div><a className="button" href={`${import.meta.env.BASE_URL}Albert-Doe-CV.pdf`} download>Download CV</a></div></section>

        <section id="contact" className="section section-wrap contact-section">
          <SectionHeading title={t.contactTitle} subtitle={t.contactSub}/>
          <div className="contact-grid">
            <div className="contact-details">
              <a href={`mailto:${email}`}><Mail/><span><small>EMAIL</small>{email}</span><ArrowUpRight/></a>
              <a href={`tel:${phone}`}><Phone/><span><small>PHONE</small>{phone}</span><ArrowUpRight/></a>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle/><span><small>WHATSAPP</small>Message me directly</span><ArrowUpRight/></a>
              <div className="location-line"><MapPin/><span><small>LOCATION</small>Harper City, Maryland County, Liberia</span></div>
              <div className="social-links"><a href="https://github.com/albert-doe" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://lnkd.in/p/eRsspr4V" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a></div>
            </div>
            <form className="contact-form" onSubmit={prepareEmail}>
              <label>Your name<input name="name" required placeholder="Your full name"/></label>
              <label>Your email<input name="email" type="email" required placeholder="you@example.com"/></label>
              <label>Subject<input name="subject" required placeholder="How can I help?"/></label>
              <label>Message<textarea name="message" rows="4" required placeholder="Tell me a little about your inquiry..."/></label>
              <button className="button" type="submit">{t.send} <Send size={16}/></button>
              <small>This opens your email app with the message filled in. Press send there to deliver it.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark">AD</span><span>ALBERT<span className="gold"> DOE</span><small>TECHNOLOGY · INNOVATION · GROWTH</small></span></a>
        <p>{t.footer}</p>
        <div className="footer-links"><a href="#home">Home</a><a href="#projects">Projects</a><a href="#contact">Contact</a><a href="https://github.com/albert-doe" target="_blank" rel="noreferrer">GitHub <ExternalLink size={12}/></a></div>
        <small>© {new Date().getFullYear()} Albert Doe. All rights reserved.</small>
      </footer>
      <a className="whatsapp-float" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" aria-label="Contact on WhatsApp"><MessageCircle/></a>
    </div>
  )
}
