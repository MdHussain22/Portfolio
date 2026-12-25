import './App.css'

const projects = [
  {name:'Doctor247', number:'01', icon:'+', theme:'health', type:'Healthcare · Full-stack', desc:'An online doctor consultation platform with appointment booking, doctor and patient portals, and Google Calendar integration.', tech:['React','Node.js','PostgreSQL','Prisma','Google Calendar'], live:'https://doctor247.onrender.com', repo:'https://github.com/MdHussain22/Doctor247'},
  {name:'Looma Agents', number:'02', icon:'✦', theme:'looma', type:'AI & workflow automation', desc:'A personal automation platform for monitoring inboxes, tracking follow-ups, detecting page updates and sending reminders.', tech:['JavaScript','Node.js','Neon','Google APIs'], live:'https://looma-agents.onrender.com', repo:'https://github.com/MdHussain22/Looma'},
  {name:'BloodLink', number:'03', icon:'♥', theme:'blood', type:'Community · Full-stack', desc:'A community demo that connects potential blood donors with local blood requests using reported blood groups and availability.', tech:['React','Express','PostgreSQL','Neon'], live:'https://bloodlink-hussain.onrender.com', repo:'https://github.com/MdHussain22/BloodLink'}
]
const skills = ['React','JavaScript','HTML & CSS','Node.js','Express.js','PostgreSQL','MongoDB','REST APIs','Git & GitHub','Java','Python','C']

function External({href,children,className=''}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
}

function Project({project:p}) {
  return <article className="project-card">
    <div className={'project-art '+p.theme} aria-hidden="true">
      <div className="art-grid" />
      <div className="art-top"><span>PROJECT / {p.number}</span><span>●</span></div>
      <div className="art-icon">{p.icon}</div>
      <div className="art-title">{p.name}</div>
      <div className="art-line"><i/><i/><i/></div>
    </div>
    <div className="project-content">
      <span className="eyebrow project-type">{p.type}</span>
      <h3>{p.name}</h3><p>{p.desc}</p>
      <ul className="tags" aria-label="Technologies">{p.tech.map(t=><li key={t}>{t}</li>)}</ul>
      <div className="project-links"><External href={p.live} className="action-link">Open project</External><External href={p.repo} className="secondary-link">Source code</External></div>
    </div>
  </article>
}

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="shell header-inner">
      <a href="#top" className="brand" aria-label="Md Hussain home"><span className="brand-mark">MH<span>.</span></span><span className="brand-name">Md Hussain</span></a>
      <nav aria-label="Main navigation"><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#about">About</a><a href="#contact" className="nav-contact">Contact <span>↗</span></a></nav>
    </div></header>
    <main id="main">
      <section id="top" className="shell hero">
        <div className="hero-main">
          <p className="eyebrow hero-kicker"><span className="status-dot"/> COMPUTER SCIENCE & ENGINEERING · 2028</p>
          <h1>Hi, I’m<br/><span>Md Hussain.</span></h1>
          <p className="hero-role">Full-stack developer <span>·</span> AI & automation enthusiast</p>
          <p className="intro">I’m a B.Tech CSE student at Integral University, Lucknow. I build practical web applications and explore how AI can make everyday workflows more useful.</p>
          <div className="hero-actions"><a href="#work" className="primary-button">Explore my projects <span>↓</span></a><External href="https://github.com/MdHussain22" className="outline-button">GitHub</External></div>
        </div>
        <aside className="hero-aside" aria-label="At a glance">
          <div className="profile-mark" aria-hidden="true"><div className="orbit-ring"/><span>MH<span>.</span></span><div className="corner c1"/><div className="corner c2"/></div>
          <div className="quick-facts"><div><span>BASED IN</span><strong>Lucknow, India</strong></div><div><span>STUDYING</span><strong>B.Tech CSE · 2028</strong></div><div><span>FOCUS</span><strong>Backend & AI integration</strong></div></div>
        </aside>
      </section>
      <section id="work" className="shell section"><div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Projects that solve<br/>real problems.</h2></div><p>A selection of applications I’ve developed across healthcare, automation and community technology.</p></div><div className="project-grid">{projects.map(p=><Project key={p.name} project={p}/>)}</div></section>
      <section id="experience" className="shell section"><div className="section-heading"><div><span className="eyebrow">02 / EXPERIENCE</span><h2>Learning by building.</h2></div></div>
        <article className="experience-card"><div className="experience-logo" aria-hidden="true">SW</div><div className="experience-main"><p className="eyebrow">Sipher Web Pvt. Ltd. · 6-week internship</p><h3>Agentic AI & Generative AI Intern</h3><p>Worked in a team on a Personal AI Productivity Assistant, contributing to GitHub management and project documentation while exploring AI-driven workflows.</p></div><span className="experience-badge">Internship</span></article>
      </section>
      <section id="about" className="shell section about"><div><p className="eyebrow">03 / ABOUT</p><h2>Curious about<br/>what comes next.</h2><p>I’m pursuing Computer Science and Engineering at Integral University. I enjoy connecting frontend interfaces to backend systems, learning new technologies, and strengthening my computer science fundamentals through DSA and GATE preparation.</p><div className="education"><span>EDUCATION</span><strong>Integral University, Lucknow</strong><p>B.Tech · Computer Science & Engineering · Expected 2028</p></div></div><div className="skills"><h3>Tools & technologies</h3><ul className="skill-list">{skills.map(s=><li key={s}>{s}</li>)}</ul></div></section>
      <section id="contact" className="shell section"><div className="contact-card"><div><p className="eyebrow">04 / GET IN TOUCH</p><h2>Let’s connect.</h2><p>I’m interested in software development opportunities, collaborations and learning from other developers.</p></div><div className="contact-links"><a href="mailto:mdhussain403913@gmail.com" className="primary-button">Email me <span>↗</span></a><External href="https://www.linkedin.com/in/md-hussain-454728379/" className="outline-button">LinkedIn</External><External href="https://github.com/MdHussain22" className="outline-button">GitHub</External></div></div></section>
    </main>
    <footer className="shell footer"><span>© {new Date().getFullYear()} Md Hussain</span><a href="#top">Back to top ↑</a></footer>
  </>
}
