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
      'Added live web search so the assistant can retrieve current information during conversations.',
      'Integrated the Meta smart-glasses camera workflow, allowing Caelus to capture and interpret visual input from the glasses; developed and tested through Xcode.'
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

const projectPages = {
  arcadia: {
    number: '01',
    title: 'Arcadia',
    subtitle: 'Daily Browser Gaming Platform',
    stack: 'React · TypeScript · Vite · Supabase',
    intro: 'Arcadia is an independent browser-game platform built around original daily puzzles and short-form challenges.',
    overview: 'The platform brings several distinct daily game formats together in one place. The focus is on lightweight, repeatable gameplay, clear interaction design, and keeping each challenge accessible directly in the browser.',
    features: [
      ['WHEN', 'A historical-year deduction game built around estimating when an event occurred.'],
      ['UNSCRAMBLE', 'A word game that challenges players to reconstruct words from scrambled letters.'],
      ['BRAINSTORM', 'A timed creative challenge built around generating answers from a prompt.']
    ],
    implementation: [
      'Developed the platform with React and TypeScript, using Vite as the development and build tool.',
      'Implemented daily puzzle selection, local attempt persistence, duplicate-attempt prevention, and device-local statistics.',
      'Built a curated phrase-validation system for BRAINSTORM so the game can validate answers without relying on an external AI API.',
      'Integrated Supabase to support aggregated global daily score distributions.'
    ],
    link: 'https://arcadia.net.gg/',
    repo: 'https://github.com/dulcarex/arcadia'
  },
  caelus: {
    number: '02',
    title: 'Caelus',
    subtitle: 'Personal AI Assistant',
    stack: 'Swift · iOS · Python · FastAPI · WebRTC · Meta Wearables',
    intro: 'Caelus is a functional personal AI assistant prototype designed around natural, real-time interaction across an iPhone and smart glasses.',
    overview: 'The project combines a native iOS application with a Python backend and real-time audio infrastructure. It is currently run and tested through Xcode rather than distributed through the App Store.',
    features: [
      ['Real-time voice interaction', 'Conversational voice workflows with speech recognition and text-to-speech.'],
      ['Live web search', 'Can search the web during conversations to retrieve current information.'],
      ['Glasses camera', 'Can use the Meta smart-glasses camera to capture visual input and interpret what the camera sees.'],
      ['Speaker identification', 'Includes speaker-identification components as part of the voice interaction system.']
    ],
    implementation: [
      'Developed a native iOS application in Swift and connected it to a Python backend for assistant workflows.',
      'Integrated real-time voice interaction and WebRTC-based audio infrastructure.',
      'Added live web search to retrieve information during conversations.',
      'Integrated the Meta smart-glasses camera workflow so Caelus can receive and interpret visual input from the glasses.'
    ],
    link: '',
    repo: ''
  },
  'recombination-reader': {
    number: '03',
    title: 'Recombination Reader',
    subtitle: 'Computational Genomics · UC Santa Cruz',
    stack: 'Python · NCBI GenBank · Matplotlib · Algorithm Design',
    intro: 'Recombination Reader is a computational system designed to identify and risk-assess potential viral recombination events.',
    overview: 'The project uses sequence-analysis techniques to identify candidate recombination regions and present results in a form that can be explored and interpreted.',
    features: [
      ['K-mer indexing', 'Uses k-mer indexing as part of the sequence-comparison workflow.'],
      ['Sliding-window analysis', 'Scans genomic sequences to identify candidate regions for further assessment.'],
      ['Confidence-scored predictions', 'Produces predictions that include candidate hotspots and breakpoints.'],
      ['GenBank retrieval and visualization', 'Retrieves genome data from NCBI GenBank and visualizes results with Matplotlib.']
    ],
    implementation: [
      'Applied k-mer indexing and sliding-window algorithms to identify candidate recombination regions.',
      'Retrieved genome data from NCBI GenBank.',
      'Generated confidence-scored predictions, including candidate hotspots and breakpoints.',
      'Used Matplotlib to visualize recombination-related results.'
    ],
    link: '',
    repo: ''
  }
}

function SiteNav() {
  return <nav className="portfolio-nav" aria-label="Portfolio navigation">
    <a className="portfolio-brand" href="/">DULCAMARA REX</a>
    <div className="portfolio-nav-links">
      <a href="/about">ABOUT</a>
      <a href="/projects">PROJECTS</a>
      <a href="/resume">RESUME</a>
      <a href="/contact">CONTACT</a>
      <a className="portfolio-domain-switch" href={(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? '/?site=personal' : 'https://dulca.life'}>PERSONAL ↗</a>
    </div>
  </nav>
}

function PageShell({ children }: { children: React.ReactNode }) {
  return <main className="portfolio-site">
    <div className="portfolio-atmosphere" aria-hidden="true"><div className="portfolio-grain" /></div>
    <SiteNav />
    {children}
    <footer className="portfolio-footer"><a href="/">DULCAMARA REX</a><span>SOFTWARE · COMPUTATION · BIOLOGY</span></footer>
  </main>
}

function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return <header className="portfolio-page-intro">
    <p className="portfolio-eyebrow">{kicker}</p>
    <h1>{title}</h1>
    <p>{lede}</p>
  </header>
}

function HomePage() {
  return <PageShell>
    <section className="portfolio-hero" id="top">
      <div className="portfolio-hero-copy">
        <p className="portfolio-eyebrow">COMPUTER SCIENCE · BIOINFORMATICS</p>
        <h1>Building at the intersection of software and science.</h1>
        <p className="portfolio-hero-lede">I'm Dulcamara Rex, a Computer Science and Bioinformatics student at the University of California, Santa Cruz. I build software, explore computational approaches to biological problems, and work on independent projects across both fields.</p>
        <div className="portfolio-hero-actions">
          <a href="/projects">EXPLORE PROJECTS ↗</a>
          <a href="/resume">VIEW RESUME ↗</a>
        </div>
      </div>
      <div className="portfolio-portrait-wrap">
        <img src="/portrait.jpg" alt="Portrait of Dulcamara Rex" className="portfolio-portrait" />
        <span className="portfolio-portrait-caption">DULCAMARA REX · UCSC</span>
      </div>
    </section>
    <section className="portfolio-home-feature">
      <div><p className="portfolio-eyebrow">SELECTED WORK</p><h2>Projects built across disciplines.</h2></div>
      <div className="portfolio-home-cards">
        {Object.entries(projectPages).map(([slug, project]) => <a className="portfolio-home-card" href={`/projects/${slug}`} key={slug}>
          <span>{project.number} / PROJECT</span><h3>{project.title}</h3><p>{project.subtitle}</p><b>VIEW PROJECT ↗</b>
        </a>)}
      </div>
    </section>
    <section className="portfolio-home-about">
      <p className="portfolio-eyebrow">A LITTLE ABOUT ME</p>
      <h2>Interested in how computation can help us understand and build things.</h2>
      <a href="/about">MORE ABOUT ME ↗</a>
    </section>
  </PageShell>
}

function AboutPage() {
  return <PageShell>
    <PageIntro kicker="DULCAMARA REX / ABOUT" title="About me." lede="Computer Science and Bioinformatics student at the University of California, Santa Cruz." />
    <section className="portfolio-detail-layout">
      <div className="portfolio-detail-main">
        <h2>Software, science, and independent projects.</h2>
        <p>I'm Dulcamara Rex, a Computer Science and Bioinformatics student at UC Santa Cruz. I'm interested in the ways software and computation can help us understand complex systems and build useful tools.</p>
        <p>My work moves between different kinds of problems: building interactive web applications, developing AI-powered systems, and applying algorithms to biological data. I enjoy taking an idea from an early concept through implementation, testing, and refinement.</p>
        <p>I'm particularly interested in software engineering, artificial intelligence, algorithms, computational biology, and scientific data analysis. I like projects that require moving between disciplines and learning whatever tools are needed to solve the problem.</p>
        <p>Outside of coursework, I spend time building independent projects and experimenting with creative technology.</p>
        <div className="portfolio-about-links"><a href="/projects">EXPLORE MY PROJECTS ↗</a><a href="/resume">VIEW RESUME ↗</a></div>
      </div>
      <aside className="portfolio-detail-aside"><img src="/portrait.jpg" alt="Portrait of Dulcamara Rex" /><span>BASED IN CALIFORNIA</span><span>UC SANTA CRUZ</span><span>COMPUTER SCIENCE & BIOINFORMATICS</span></aside>
    </section>
  </PageShell>
}

function ProjectsPage() {
  return <PageShell>
    <PageIntro kicker="DULCAMARA REX / SELECTED WORK" title="Projects." lede="Software and computational projects spanning interactive applications, AI systems, and computational biology." />
    <section className="portfolio-project-directory">
      {Object.entries(projectPages).map(([slug, project]) => <a className="portfolio-directory-item" href={`/projects/${slug}`} key={slug}>
        <span className="portfolio-project-number">{project.number}</span>
        <div><h2>{project.title}</h2><p>{project.subtitle}</p><span className="portfolio-project-stack">{project.stack}</span></div>
        <b>VIEW DETAILS ↗</b>
      </a>)}
    </section>
  </PageShell>
}

function ProjectPage({ slug }: { slug: keyof typeof projectPages }) {
  const project = projectPages[slug]
  return <PageShell>
    <PageIntro kicker={`${project.number} / PROJECT`} title={project.title} lede={project.subtitle} />
    <section className="portfolio-detail-layout">
      <div className="portfolio-detail-main">
        <p className="portfolio-project-stack">{project.stack}</p>
        <h2>{project.intro}</h2>
        <p>{project.overview}</p>
        <h3>Features & capabilities</h3>
        <div className="portfolio-feature-list">{project.features.map(([title, desc]) => <div key={title}><h4>{title}</h4><p>{desc}</p></div>)}</div>
        <h3>Implementation</h3>
        <div className="portfolio-implementation">{project.implementation.map((item, i) => <p key={i}>{item}</p>)}</div>
        <div className="portfolio-about-links">
          {project.link && <a href={project.link} target="_blank" rel="noreferrer">OPEN LIVE PROJECT ↗</a>}
          {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">VIEW SOURCE ON GITHUB ↗</a>}
          <a href="/projects">← ALL PROJECTS</a>
        </div>
      </div>
      <aside className="portfolio-project-aside"><span>PROJECT</span><strong>{project.title}</strong><span>TECHNOLOGIES</span><p>{project.stack}</p><span>MORE WORK</span><a href="/projects">PROJECT DIRECTORY ↗</a></aside>
    </section>
  </PageShell>
}

function ResumePage() {
  return <PageShell>
    <PageIntro kicker="DULCAMARA REX / RESUME" title="Resume." lede="Education, experience, selected technical projects, and skills." />
    <section className="portfolio-resume-page">
      <div className="portfolio-resume-actions"><a href="/resume.pdf" target="_blank" rel="noreferrer">OPEN PDF ↗</a><a href="/resume.pdf" download>DOWNLOAD RESUME ↓</a></div>
      <iframe title="Dulcamara Rex resume" src="/resume.pdf" />
    </section>
  </PageShell>
}

function ContactPage() {
  return <PageShell>
    <PageIntro kicker="DULCAMARA REX / CONTACT" title="Get in touch." lede="I'm interested in opportunities to build, collaborate, and work on challenging technical problems." />
    <section className="portfolio-contact-page">
      <a href="mailto:dulcarex@gmail.com"><span>EMAIL</span><strong>dulcarex@gmail.com</strong><b>↗</b></a>
      <a href="https://github.com/dulcarex" target="_blank" rel="noreferrer"><span>GITHUB</span><strong>github.com/dulcarex</strong><b>↗</b></a>
      <a href="https://dulca.life"><span>PERSONAL WEBSITE</span><strong>dulca.life</strong><b>↗</b></a>
    </section>
  </PageShell>
}

export default function ProfessionalSite() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/about') return <AboutPage />
  if (path === '/projects') return <ProjectsPage />
  if (path === '/projects/arcadia') return <ProjectPage slug="arcadia" />
  if (path === '/projects/caelus') return <ProjectPage slug="caelus" />
  if (path === '/projects/recombination-reader') return <ProjectPage slug="recombination-reader" />
  if (path === '/resume') return <ResumePage />
  if (path === '/contact') return <ContactPage />
  return <HomePage />
}
