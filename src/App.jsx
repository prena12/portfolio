import { useEffect } from 'react'
import heroImg from './assets/hero.png'
import aboutImg from './assets/about.png'
import './App.css'

const services = [
  {
    title: 'Web Development',
    description:
      'Architecting scalable, responsive, and high-performance web applications using modern stacks like React, Tailwind, and FastAPI.',
    icon: '⌨️',
  },
  {
    title: 'UI/UX Design',
    description:
      'Crafting intuitive, aesthetically striking interfaces that prioritize human-computer interaction and seamless user journeys.',
    icon: '🎨',
  },
  {
    title: 'Artificial Intelligence',
    description:
      'Developing and integrating machine learning systems, including computer vision solutions like YOLO, to solve complex real-world problems.',
    icon: '🧠',
  },
]

const projects = [
  {
    title: 'IntelliClaim: AI Damage Assessment',
    role: 'AI & Full-Stack Developer',
    description:
      'An AI-powered vehicle damage assessment platform utilizing YOLOv8 for precise damage detection and severity classification. Features a robust admin dashboard for insurance claim management.',
    tags: ['React', 'FastAPI', 'Firebase', 'YOLOv8', 'OpenCV'],
    link: '#',
  },
  {
    title: 'HappyPie E-Commerce',
    role: 'Frontend Developer',
    description:
      'A responsive, high-performance e-commerce platform with dynamic product listings, efficient state management, and optimized cart flows ensuring a seamless experience across all devices.',
    tags: ['React', 'Tailwind CSS', 'REST APIs', 'Node.js'],
    link: '#',
  },
  {
    title: 'Blood Bank Management',
    role: 'Software Engineer',
    description:
      'A comprehensive desktop application for efficient blood inventory management. Built to handle seamless donation tracking and advanced reporting to optimize critical healthcare operations.',
    tags: ['Java', 'MySQL', 'Swing', 'AWT'],
    link: '#',
  },
]

const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['Python', 'Java', 'C++', 'JavaScript/TypeScript'],
  },
  {
    title: 'Web Technologies',
    skills: ['React', 'Tailwind CSS', 'FastAPI', 'Node.js', 'HTML/CSS'],
  },
  {
    title: 'AI & Data Science',
    skills: ['YOLOv8', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
  },
  {
    title: 'Tools & Databases',
    skills: ['MySQL', 'MongoDB', 'Firebase', 'Git', 'GitHub', 'Linux'],
  },
]

function App() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (!window.location.hash || window.location.hash === '#about')) {
      window.history.replaceState(null, '', '#home')
    }
  }, [])

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">
          <a href="#home">Portfolio</a>
        </div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <span className="eyebrow">HELLO, IT&apos;S ME</span>
            <h1>Prena Goindani</h1>
            <p className="hero-subtitle">and I&apos;m a Web Developer · UI/UX Designer · AI Specialist</p>
            <p className="hero-text">
              I am a graduate with real experience creating modern, responsive web applications and AI-driven digital products.
              I turn ideas into polished interfaces and intelligent solutions that users love.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button primary">View Projects</a>
              <a href="/prena_goindani_CV.pdf" className="button secondary" download>
                Download CV
              </a>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-frame">
              <img src={heroImg} alt="Prena Goindani" className="hero-image" />
            </div>
          </div>
        </section>

        <section className="section-grid" id="about">
          <div className="section-heading">
            <span className="eyebrow">ABOUT ME</span>
            <h2>Blending Design, Engineering & AI</h2>
          </div>
          <div className="about-row">
            <div className="about-text">
              <p>
                I’m Prena Goindani, a passionate software developer currently graduate from Sukkur IBA University. I specialize in building innovative solutions that merge web development, intuitive design, and cutting-edge artificial intelligence.
              </p>
              <p>
                With hands-on experience in full-stack development and AI-powered applications, I’ve worked on projects ranging from e-commerce platforms to intelligent insurance claim systems. My approach combines technical expertise with a deep understanding of user experience to create meaningful digital products.
              </p>
              <p>
                Awarded the prestigious SEEF Scholarship and Prime Minister Laptop by the Government of Sindh, I’m committed to continuous learning, solving real-world problems, and contributing to transformative technology solutions.
              </p>
            </div>
            <div className="about-image">
              <img src={aboutImg} alt="AI illustration" />
            </div>
          </div>
        </section>

        <section className="section-block" id="services">
          <div className="section-heading center">
            <span className="eyebrow">WHAT I DO</span>
            <h2>Services</h2>
          </div>
          <div className="cards-grid">
            {services.map((service) => (
              <article key={service.title} className="card service-card">
                <div className="card-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="projects">
          <div className="section-heading center">
            <span className="eyebrow">MY WORK</span>
            <h2>Featured Projects</h2>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-header">
                  <div>
                    <h3>{project.title}</h3>
                    <p className="project-role">{project.role}</p>
                  </div>
                  <a href={project.link} className="project-link" aria-label={`Open ${project.title}`}>
                    ↗
                  </a>
                </div>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <p className="project-footnote">Real-time AI inference & secure claim processing</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="skills">
          <div className="section-heading center">
            <span className="eyebrow">TECHNICAL EXPERTISE</span>
            <h2>Skills</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="skill-card">
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section-block contact-block" id="contact">
          <div className="section-heading center">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>Let&apos;s Talk</h2>
          </div>
          <div className="contact-info">
            <p className="contact-email">goindaniprernna20@gmail.com</p>
            <div className="contact-row">
              <span>📞 +92 315 2487833</span>
              <span>✉️ goindaniprernna20@gmail.com</span>
            </div>
            <div className="social-actions">
              <a href="https://github.com/prena12" aria-label="GitHub profile" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/prena-goindani-453a17280/" aria-label="LinkedIn profile" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        © 2026 Prena Goindani. All rights reserved.
      </footer>
    </div>
  )
}

export default App
