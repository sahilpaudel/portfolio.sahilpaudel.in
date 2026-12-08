import React, { useEffect, useState } from 'react';
import './App.css';
import { works } from './utility/workData';
import { projects } from './utility/projectData';
import { educations } from './utility/educationData';
import { profiles } from './utility/profileData';
import { skills } from './utility/skillData';
import { adventures, travelLog } from './utility/adventureData';

const featuredProjects = [...projects].sort((left, right) => right.year - left.year);
const yearsOfExperience = Math.max(new Date().getFullYear() - 2017, 1);

const shellLines = [
  { prompt: 'sahil@prod:~$ whoami', output: 'Senior software engineer building backend-first systems.' },
  { prompt: 'sahil@prod:~$ stack --current', output: 'Java / Spring Boot / SQS / Redis' },
  { prompt: 'sahil@prod:~$ stack --history', output: 'Java / Go / Spring Boot / Elixir / Phoenix / Kafka / Redis / MySQL / MSSQL / Postgres' },
  { prompt: 'sahil@prod:~$ location', output: 'Bengaluru, India' },
  { prompt: 'sahil@prod:~$ hometown', output: 'Kangpokpi, Manipur' },
  { prompt: 'sahil@prod:~$ extras', output: '2 ginger cats / international trips / calm systems' }
];

const quickStats = [
  { label: 'Experience', value: `${yearsOfExperience}+ years` },
  { label: 'Shipped', value: `${projects.length} systems` },
  { label: 'Chapters', value: `${works.length} companies` },
  { label: 'Focus', value: 'Backend + product' }
];

const primaryProfiles = profiles.filter((profile) =>
  ['Github', 'EngineBogie', 'Instagram', 'Youtube', 'Twitter'].includes(profile.name)
);
const engineBogieProfile = profiles.find((profile) => profile.name === 'EngineBogie');

const summarize = (description) => {
  const sentence = description.split('. ')[0] || description;
  return sentence.endsWith('.') ? sentence : `${sentence}.`;
};

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('theme') : null;
    return saved || 'dark';
  });
  const [isShellClosed, setIsShellClosed] = useState(false);
  const [isShellMinimized, setIsShellMinimized] = useState(false);
  const [visibleProjectCount, setVisibleProjectCount] = useState(4);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="page-shell">
      <header className="site-nav">
        <button type="button" className="brand" onClick={() => scrollToSection('home')}>
          <span className="brand-mark">&gt;_</span>
          <span className="brand-text">
            <strong>~/sahil-paudel</strong>
            <small>sde-3 · backend &amp; distributed systems</small>
          </span>
        </button>

        <nav className="nav-links" aria-label="Primary">
          <button type="button" onClick={() => scrollToSection('projects')}>
            <span className="nav-idx">01.</span>projects
          </button>
          <button type="button" onClick={() => scrollToSection('experience')}>
            <span className="nav-idx">02.</span>experience
          </button>
          <button type="button" onClick={() => scrollToSection('education')}>
            <span className="nav-idx">03.</span>education
          </button>
          <button type="button" onClick={() => scrollToSection('adventures')}>
            <span className="nav-idx">04.</span>adventures
          </button>
          <button type="button" onClick={() => scrollToSection('contact')}>
            <span className="nav-idx">05.</span>contact
          </button>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </header>

      <main className="content-wrap">
        <section className="hero-stage" id="home">
          <div className="hero-grid">
            <article
              className={`shell-window ${isShellMinimized ? 'shell-window-minimized' : ''}`}
            >
              <div className="shell-bar">
                <button
                  type="button"
                  className="shell-dot-button shell-dot-button-close"
                  onClick={() => setIsShellClosed((current) => !current)}
                  aria-label={isShellClosed ? 'Reopen terminal session' : 'Close terminal session'}
                  title={isShellClosed ? 'Re-run' : 'Exit'}
                >
                  <span className="shell-dot shell-dot-red">
                    <span className="shell-dot-glyph shell-dot-glyph-close">×</span>
                  </span>
                </button>
                <button
                  type="button"
                  className="shell-dot-button shell-dot-button-minimize"
                  onClick={() => {
                    if (isShellClosed) {
                      setIsShellClosed(false);
                      setIsShellMinimized(false);
                    } else {
                      setIsShellMinimized((current) => !current);
                    }
                  }}
                  aria-label={
                    isShellClosed
                      ? 'Reopen terminal session'
                      : isShellMinimized
                        ? 'Expand terminal window'
                        : 'Minimize terminal window'
                  }
                  aria-pressed={isShellMinimized}
                  title={isShellClosed ? 'Reopen' : isShellMinimized ? 'Expand' : 'Minimize'}
                >
                  <span className="shell-dot shell-dot-yellow">
                    <span className="shell-dot-glyph">-</span>
                  </span>
                </button>
                <span className="shell-dot shell-dot-green" />
                <p className="shell-title">sahil@prod: ~/engineer.profile.sh — zsh</p>
              </div>

              {isShellClosed ? (
                <div className="shell-exited">
                  <p className="shell-prompt">[Process exited with code 0]</p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setIsShellClosed(false);
                      setIsShellMinimized(false);
                    }}
                  >
                    $ ./engineer.profile.sh
                  </button>
                </div>
              ) : (
                <div className="shell-content">
                  <p className="shell-kicker">$ ./engineer.profile.sh --verbose</p>
                  <h1>
                    Sahil Paudel<span className="cursor-caret" aria-hidden="true">_</span>
                  </h1>
                  <p className="shell-summary">
                    Backend systems, clean interfaces, and high-throughput pipelines split between code, cats, and flights.
                  </p>

                  <div className="shell-logs">
                    {shellLines.map((line) => (
                      <div key={line.prompt} className="shell-line">
                        <p className="shell-prompt">{line.prompt}</p>
                        <p className="shell-output">{line.output}</p>
                      </div>
                    ))}
                  </div>

                  <div className="hero-actions">
                    <button type="button" className="btn btn-primary" onClick={() => scrollToSection('projects')}>
                      ls ./projects
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={() => scrollToSection('experience')}>
                      cat ./experience.log
                    </button>
                    <a className="btn btn-ghost" href="mailto:sahilpaudel@yahoo.in">
                      mail sahil@
                    </a>
                    {engineBogieProfile && (
                      <a
                        className="btn btn-ghost"
                        href={engineBogieProfile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        mock interviews ↗
                      </a>
                    )}
                  </div>
                </div>
              )}
            </article>

            <aside className="spec-panel" aria-label="Engineer system specification">
              <div className="shell-bar spec-bar">
                <span className="spec-filename">profile.config.json</span>
                <span className="spec-status">
                  <span className="status-dot" aria-hidden="true" />
                  SDE 3 @ AiDash
                </span>
              </div>

              <pre className="spec-code">
                <code>
                  <span className="tok-brace">{'{'}</span>{'\n'}
                  {'  '}<span className="tok-key">"name"</span>: <span className="tok-str">"Sahil Paudel"</span>,{'\n'}
                  {'  '}<span className="tok-key">"role"</span>: <span className="tok-str">"Senior Software Engineer"</span>,{'\n'}
                  {'  '}<span className="tok-key">"currentOrg"</span>: <span className="tok-str">"AiDash"</span>,{'\n'}
                  {'  '}<span className="tok-key">"experience"</span>: <span className="tok-num">{yearsOfExperience}</span>,{'\n'}
                  {'  '}<span className="tok-key">"coreStack"</span>: [<span className="tok-str">"Java"</span>, <span className="tok-str">"Spring Boot"</span>, <span className="tok-str">"Kafka"</span>, <span className="tok-str">"Redis"</span>, <span className="tok-str">"Go"</span>],{'\n'}
                  {'  '}<span className="tok-key">"focus"</span>: [<span className="tok-str">"Distributed Systems"</span>, <span className="tok-str">"Low Latency"</span>, <span className="tok-str">"Automation"</span>],{'\n'}
                  {'  '}<span className="tok-key">"base"</span>: <span className="tok-str">"Bengaluru, IN"</span>,{'\n'}
                  {'  '}<span className="tok-key">"hometown"</span>: <span className="tok-str">"Kangpokpi, Manipur"</span>{'\n'}
                  <span className="tok-brace">{'}'}</span>
                </code>
              </pre>

              <div className="quick-stats">
                {quickStats.map((item) => (
                  <article key={item.label} className="stat-card">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <div className="skills-strip" aria-label="Core technical skills">
          <span className="skills-label">$ cat stack.txt</span>
          {skills.map((skill) => (
            <span key={skill} className="skill-pill">{skill}</span>
          ))}
        </div>

        <section className="section-block" id="projects">
          <div className="section-head">
            <p className="section-kicker">01. selected_work</p>
            <h2>Projects</h2>
          </div>

          <div className="projects-grid">
            {featuredProjects.slice(0, visibleProjectCount).map((project) => (
              <article
                key={`${project.company}-${project.name}-${project.year}`}
                className="project-card"
              >
                <div className="project-meta">
                  <div className="project-company">
                    <img src={`/${project.logo}`} alt={project.company} className="project-logo" />
                    <div>
                      <span>{project.company}</span>
                      <strong>{project.contribution}</strong>
                    </div>
                  </div>
                  <p className="project-year">[{project.year}]</p>
                </div>

                <h3>{project.name}</h3>
                <p className="project-summary">{summarize(project.description)}</p>

                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span key={`${project.name}-${item}`} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {visibleProjectCount < featuredProjects.length && (
            <div className="projects-more-wrap">
              <button
                type="button"
                className="projects-more"
                onClick={() => setVisibleProjectCount((count) => Math.min(count + 2, featuredProjects.length))}
              >
                $ git log --all (+{featuredProjects.length - visibleProjectCount} more)
              </button>
            </div>
          )}
        </section>

        <section className="section-block split-layout" id="experience">
          <div>
            <div className="section-head">
              <p className="section-kicker">02. career_timeline</p>
              <h2>Experience</h2>
            </div>

            <div className="experience-list">
              {works.map((work) => (
                <article key={work.name} className="experience-card">
                  <div className="experience-left">
                    <p>{work.year}</p>
                    <h3>{work.role}</h3>
                    <span>{work.name}</span>
                  </div>

                  <div className="experience-right">
                    {work.website ? (
                      <a href={work.website} target="_blank" rel="noopener noreferrer" className="company-mark-link" title={`Visit ${work.name}`}>
                        <img src={`/${work.image}`} alt={work.name} className="company-mark" />
                      </a>
                    ) : (
                      <img src={`/${work.image}`} alt={work.name} className="company-mark" />
                    )}
                    <small>{work.domain}</small>
                    <small>{work.location}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="side-column">
            <article className="info-card" id="education">
              <p className="section-kicker">03. education</p>
              <div className="info-list">
                {educations.map((education) => (
                  <div key={`${education.name}-${education.year}`} className="info-row">
                    <span>{education.year}</span>
                    <div>
                      <strong>{education.name}</strong>
                      <p>{education.from}</p>
                      <span className="edu-grade">{education.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="info-card" id="contact">
              <p className="section-kicker">05. contact</p>
              <h3>Open to good engineering work.</h3>
              <a className="contact-link" href="mailto:sahilpaudel@yahoo.in">
                sahilpaudel@yahoo.in
              </a>

              {engineBogieProfile && (
                <a
                  className="mentoring-link"
                  href={engineBogieProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="mentoring-kicker">$ ./mock-interview --enginebogie</span>
                  <strong>Interview prep &amp; mock interviews for candidates ↗</strong>
                </a>
              )}

              <div className="social-list">
                {primaryProfiles.map((profile) => (
                  <a key={profile.name} href={profile.url} target="_blank" rel="noopener noreferrer">
                    {profile.name}
                  </a>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section-block" id="adventures">
          <div className="section-head">
            <p className="section-kicker">04. beyond_code</p>
            <h2>Adventures</h2>
          </div>

          <div className="adventures-grid">
            {adventures.map((adventure) => (
              <article key={adventure.name} className="adventure-card">
                {adventure.image && (
                  <div className="adventure-img-wrap">
                    <img
                      className="adventure-img"
                      src={adventure.image}
                      alt={adventure.name}
                    />
                    <div className="adventure-img-overlay" />
                    <div className="adventure-img-meta">
                      <div className="adventure-badges">
                        <span className="adventure-type">{adventure.type}</span>
                        {adventure.difficulty && (
                          <span className={`adventure-difficulty adventure-difficulty--${adventure.difficulty.toLowerCase()}`}>
                            {adventure.difficulty}
                          </span>
                        )}
                      </div>
                      <span className="adventure-elev">
                        <span className="adventure-elev-ft">{adventure.elevation}</span>
                        <span className="adventure-elev-m">{adventure.elevationMetric}</span>
                      </span>
                    </div>
                  </div>
                )}
                <div className="adventure-body">
                  <h3 className="adventure-name">{adventure.name}</h3>
                  <p className="adventure-subtitle">{adventure.subtitle}</p>
                </div>
                <div className="adventure-divider" />
                <dl className="adventure-stats">
                  <div className="adventure-stat">
                    <dt>Route</dt>
                    <dd>{adventure.origin} → {adventure.location}</dd>
                  </div>
                  <div className="adventure-stat">
                    <dt>Dates</dt>
                    <dd>{adventure.startDate} – {adventure.endDate}</dd>
                  </div>
                  <div className="adventure-stat adventure-stat-row">
                    <div>
                      <dt>Duration</dt>
                      <dd>{adventure.duration}</dd>
                    </div>
                    <div>
                      <dt>Distance</dt>
                      <dd>{adventure.distance}</dd>
                    </div>
                  </div>
                </dl>
                <div className="adventure-footer">
                  <div className="adventure-tags">
                    {adventure.tags.map((tag) => (
                      <span key={tag} className="adventure-tag">{tag}</span>
                    ))}
                  </div>
                  {adventure.videoUrl && (
                    <a
                      className="adventure-video-link"
                      href={adventure.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${adventure.name} trek video`}
                    >
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M6 3.5L13 8l-7 4.5V3.5z"/>
                      </svg>
                      Watch Trek
                    </a>
                  )}
                </div>
              </article>
            ))}

            <article className="adventure-card adventure-card--travel">
              <div className="adventure-travel-head">
                <div className="adventure-badges">
                  <span className="adventure-type">{travelLog.type}</span>
                  <span className="adventure-difficulty adventure-difficulty--easy">
                    {travelLog.badge}
                  </span>
                </div>
                <span className="adventure-elev">
                  <span className="adventure-elev-ft">{travelLog.metricValue}</span>
                  <span className="adventure-elev-m">{travelLog.metricSub}</span>
                </span>
              </div>

              <div className="adventure-body">
                <h3 className="adventure-name">{travelLog.name}</h3>
                <p className="adventure-subtitle">{travelLog.subtitle}</p>
              </div>

              <div className="adventure-divider" />

              <div className="travel-places-grid" aria-label="Countries and places visited">
                {travelLog.places.map((place) => (
                  <div key={place.name} className="travel-place-chip">
                    <span className="travel-place-emoji" aria-hidden="true">{place.emoji}</span>
                    <span className="travel-place-name">{place.name}</span>
                    <span className="travel-place-code">{place.code}</span>
                  </div>
                ))}
              </div>

              <dl className="adventure-stats adventure-stats--compact">
                <div className="adventure-stat adventure-stat-row">
                  <div>
                    <dt>Home Base</dt>
                    <dd>{travelLog.origin}</dd>
                  </div>
                  <div>
                    <dt>Hometown</dt>
                    <dd>Kangpokpi, Manipur</dd>
                  </div>
                </div>
              </dl>

              <div className="adventure-footer">
                <div className="adventure-tags">
                  {travelLog.tags.map((tag) => (
                    <span key={tag} className="adventure-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Sahil Paudel</span>
        <span className="footer-sep">·</span>
        <a href="mailto:sahilpaudel@yahoo.in">sahilpaudel@yahoo.in</a>
        <span className="footer-sep">·</span>
        <span>Bengaluru, India</span>
      </footer>
    </div>
  );
}

export default App;
