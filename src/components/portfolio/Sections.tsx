'use client';

import { ArrowUpRight, Award, BriefcaseBusiness, ChevronDown, Download, Mail } from 'lucide-react';
import { profileData } from '@/data/profile';
import './sections.css';

export { Skills } from './SkillNetwork';
export { Research } from './Research';

interface ExperienceProps {
  expanded: boolean;
  onToggle: () => void;
}

export function Experience({ expanded, onToggle }: ExperienceProps) {
  const { experience: job, education, certifications, honors } = profileData;

  return (
    <section id="experience" className="wrap content-section career" aria-labelledby="career-title">
      <h2 id="career-title" className="section-title" data-assemble><BriefcaseBusiness aria-hidden /> Experience</h2>
      <div className="career-layout">
        <div className="career-track">
          <span aria-hidden="true" className="career-line" data-timeline />
          <article data-assemble>
            <p className="career-date">{job.duration} · {job.location}</p>
            <h3>{job.role} <span>at</span> {job.company}</h3>
            <p>{job.highlights[0]}</p>
            <div className="career-more" id="career-more" inert={!expanded} aria-hidden={!expanded}>
              <div>
                <ul>
                  {job.highlights.slice(1).map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </div>
            <button className="career-toggle" type="button" aria-controls="career-more"
              aria-expanded={expanded} onClick={onToggle}>
              {expanded ? 'Show less' : 'View contributions'}
              <ChevronDown size={16} aria-hidden />
            </button>
          </article>
          <article data-assemble>
            <p className="career-date">{education.duration} · {education.location}</p>
            <h3>{education.degree} in {education.major}</h3>
            <p>{education.college} · CGPA {education.cgpa}</p>
          </article>
        </div>
        <aside data-assemble className="career-certs" aria-label="Certifications and honors">
          <p className="eyebrow">Certifications</p>
          <ul>
            {certifications.map((cert) => (
              <li key={cert.name}>
                <h3>
                  {cert.credentialUrl ? (
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                      {cert.name} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  ) : cert.name}
                </h3>
                <p>{cert.issuer} · {cert.issueDate}</p>
              </li>
            ))}
          </ul>

          {honors && honors.length > 0 && (
            <div className="career-honors">
              <p className="eyebrow">Honors &amp; awards</p>
              <ul>
                {honors.map((honor) => (
                  <li key={honor.title}>
                    <h3>
                      <Award size={15} aria-hidden /> {honor.title}
                    </h3>
                    <p>{honor.issuer} · {honor.date}</p>
                    <p className="career-honor-org">Associated with {honor.organization}</p>
                    <p className="career-honor-desc">{honor.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

export function Contact() {
  const { email, linkedinUrl, githubUrl, resumePath } = profileData;
  return (
    <section id="contact" className="wrap content-section reach" aria-labelledby="reach-title">
      <p className="eyebrow" data-assemble>Contact</p>
      <h2 id="reach-title" data-assemble>Let&apos;s build something together.</h2>
      <a className="reach-mail" href={`mailto:${email}`} data-assemble>
        <Mail aria-hidden size={20} /> {email}
      </a>
      <div className="reach-links" data-assemble>
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight size={16} aria-hidden />
        </a>
        <a href={githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={16} aria-hidden />
        </a>
        <a href={resumePath} download>Resume <Download size={15} aria-hidden /></a>
      </div>
    </section>
  );
}
