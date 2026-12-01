import './professional.css'

const projects = [
  {
    number: '01',
    title: 'Arcadia',
    subtitle: 'Daily Browser Gaming Platform',
    stack: 'React · TypeScript · Vite · Supabase',
    description: 'An independent browser-game platform built around original daily puzzles and short-form challenges.',
    details: [
      'Developed a collection of daily games spanning historical-year deduction, word unscrambling, and timed creative challenges.',
      'Implemented daily puzzle selection, local attempt persistence, duplicate-attempt prevention, and device-local statistics.',
      'Built curated phrase validation for offline gameplay and integrated Supabase for aggregated daily score distributions.'
    ],
    link: 'https://arcadia.net.gg/',
    linkLabel: 'VISIT ARCADIA'
  },
  {
    number: '02',
    title: 'Caelus',
    subtitle: 'Personal AI Assistant',
    stack: 'Swift · iOS · Python · FastAPI · WebRTC',
    description: 'A functional native iOS assistant prototype combining conversational AI, real-time voice interaction, and wearable-device integration.',
    details: [
      'Developed an iOS application connected to a Python backend for conversational AI workflows.',
      'Integrated real-time voice interaction, speech recognition, text-to-speech, and speaker-identification components.',
      'Worked on Meta smart-glasses and wearable-device connectivity; currently developed and tested through Xcode.'
    ],
    link: '',
    linkLabel: ''
  },
  {
    number: '03',
    title: 'Recombination Reader',
    subtitle: 'Computational Genomics · UCSC',
    stack: 'Python · NCBI GenBank · Matplotlib',
    description: 'A computational system for identifying and risk-assessing potential viral recombination events.',
    details: [
      'Applied k-mer indexing and sliding-window algorithms to identify candidate recombination regions.',
      'Retrieved genome data from NCBI GenBank and generated confidence-scored predictions.',
      'Visualized candidate recombination hotspots and breakpoints.'
    ],
    link: '',
    linkLabel: ''
  }
]

export default function ProfessionalSite() {
  return (
    <main className="portfolio-site">
      <div className="portfolio-atmosphere" aria-hidden="true">
        <div className="portfolio-grain" />
      </div>
      <nav className="portfolio-nav" aria-label="Portfolio navigation">
        <a className="portfolio-brand" href="#top">DULCAMARA REX</a>
        <div className="portfolio-nav-links">
          <a href="#about">ABOUT</a>
          <a href="#projects">PROJECTS</a>
          <a href="#resume">RESUME</a>
          <a href="#contact">CONTACT</a>
          <a className="portfolio-domain-switch" href="https://dulca.life">PERSONAL ↗</a>
        </div>
      </nav>

      <section className="portfolio-hero" id="top">
        <div className="portfolio-hero-copy">
          <p className="portfolio-eyebrow">COMPUTER SCIENCE · BIOINFORMATICS</p>
          <h1>Building at the intersection of software and science.</h1>
          <p className="portfolio-hero-lede">I'm Dulcamara Rex, a Computer Science and Bioinformatics student at the University of California, Santa Cruz. I build software, explore computational approaches to biological problems, and work on independent projects across both fields.</p>
          <div className="portfolio-hero-actions">
            <a href="#projects">EXPLORE PROJECTS ↓</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer">VIEW RESUME ↗</a>
          </div>
        </div>
        <div className="portfolio-portrait-wrap">
          <img src="/portrait.jpg" alt="Portrait of Dulcamara Rex" className="portfolio-portrait" />
          <span className="portfolio-portrait-caption">DULCAMARA REX · UCSC</span>
        </div>
      </section>

      <section className="portfolio-section about-section" id="about">
        <div className="portfolio-section-kicker">01 / ABOUT</div>
        <div className="portfolio-section-content">
          <h2>A little about me.</h2>
          <div className="portfolio-about-copy">
            <p>I'm a Computer Science and Bioinformatics student at UC Santa Cruz interested in the ways software and computation can help us understand complex systems.</p>
            <p>My work moves between different kinds of problems: building interactive web applications, developing AI-powered tools, and applying algorithms to biological data. I enjoy taking an idea from an early concept through implementation, testing, and refinement.</p>
            <p>I'm particularly interested in software engineering, artificial intelligence, algorithms, computational biology, and scientific data analysis. Outside of coursework, I spend time building independent projects and experimenting with creative technology.</p>
          </div>
        </div>
      </section>

      <section className="portfolio-section projects-section" id="projects">
        <div className="portfolio-section-kicker">02 / SELECTED WORK</div>
        <div className="portfolio-section-content">
          <h2>Projects</h2>
          <p className="portfolio-section-intro">A selection of software and computational projects I've worked on.</p>
          <div className="portfolio-project-list">
            {projects.map(project => (
              <article className="portfolio-project" key={project.number}>
                <div className="portfolio-project-number">{project.number}</div>
                <div className="portfolio-project-main">
                  <div className="portfolio-project-heading">
                    <div>
                      <h3>{project.title}</h3>
                      <p className="portfolio-project-subtitle">{project.subtitle}</p>
                    </div>
                    {project.link && <a className="portfolio-project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} ↗</a>}
                  </div>
                  <p className="portfolio-project-description">{project.description}</p>
                  <ul>{project.details.map((detail, index) => <li key={index}>{detail}</li>)}</ul>
                  <p className="portfolio-project-stack">{project.stack}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-section resume-section" id="resume">
        <div className="portfolio-section-kicker">03 / RESUME</div>
        <div className="portfolio-section-content resume-content">
          <div>
            <h2>Experience &amp; education.</h2>
            <p>For a complete overview of my education, experience, projects, and technical skills, view or download my resume.</p>
          </div>
          <a className="portfolio-download" href="/resume.pdf" target="_blank" rel="noreferrer">OPEN RESUME PDF ↗</a>
        </div>
      </section>

      <section className="portfolio-section contact-section" id="contact">
        <div className="portfolio-section-kicker">04 / CONTACT</div>
        <div className="portfolio-section-content">
          <h2>Get in touch.</h2>
          <p>I'm interested in opportunities to build, collaborate, and work on challenging technical problems.</p>
          <div className="portfolio-contact-links">
            <a href="mailto:dulcarex@gmail.com">DULCAREX@GMAIL.COM ↗</a>
            <a href="https://github.com/dulcarex" target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href="https://dulca.life">PERSONAL SITE ↗</a>
          </div>
        </div>
      </section>

      <footer className="portfolio-footer"><span>DULCAMARA REX</span><span>SOFTWARE · COMPUTATION · BIOLOGY</span></footer>
    </main>
  )
}
