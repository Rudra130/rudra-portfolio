import { profileData as profile } from '../../data/profile';
import { projectNames, projectsData } from '../../data/projects';
import type { Answer, PortfolioAction } from './actions';

const { experience, education, skills } = profile;
const findProject = (id: string) => projectsData.find(project => project.id === id);
const logs = findProject('log-investigation');
const sql = findProject('nl-2-db');
const barter = findProject('barternow');
const research = findProject('vitpose');
const examples = [logs, barter, sql].filter(project => project !== undefined);
const experienceSummary = `${experience.role} at ${experience.company}, ${experience.duration}. ${experience.highlights[0]}`;

function projectSummary(count: number) {
  return examples.map(project => {
    const title = projectNames[project.id] ?? project.title;
    return `${title} — ${project.technologies.slice(0, count).join(', ')}`;
  }).join('\n');
}

function respond(action: PortfolioAction, text: string): Answer {
  return { action, text };
}

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

/** Local mode only reads the portfolio records and returns declarative navigation. */
export function demoReply(question: string, previous?: PortfolioAction): Answer {
  const q = normalize(question);
  if (/\b(rebuild|replay|restart|build again)\b/.test(q)) {
    return respond('rebuild', 'Replaying the construction sequence.');
  }
  if (/\b(recruiter|recruiting|hiring|job description|job match|resume view)\b/.test(q)) {
    return respond('recruiter', 'Here’s the résumé view. Paste a job description to find documented skills and related work.');
  }
  if (/^(resume|cv)\b/.test(q) || /\b(download|open|show|get|send|view|share|see|find)\b.*\b(resume|cv)\b/.test(q)) {
    return respond('resume', 'Downloading the résumé as a PDF.');
  }
  if (/\b(contact|email|mail|reach|linkedin|github|touch)\b/.test(q)) {
    return respond('contact', `Email ${profile.email}. GitHub and LinkedIn are linked below.`);
  }
  if (/\b(research|vitpose|resnet|paper|dataset)\b/.test(q)) {
    return respond('research', research?.description ?? 'The research section covers ViTPose vs ResNet.');
  }
  if (/\b(compare|comparison|versus|vs|differences?)\b/.test(q)) {
    return respond('compare', projectSummary(4));
  }
  if (/\bbarter\s*now\b/.test(q)) {
    return respond('barternow', [barter?.description, barter?.technologies.join(', ')].join('\n'));
  }
  if (/\b(nl[ -]?2[ -]?(db|sql)|natural language|text to sql)\b/.test(q) && sql) {
    return respond('ai', sql.description);
  }
  if (/\blogs?\b/.test(q) && logs) return respond('backend', logs.description);
  if (/\b(education|college|degree|university|cgpa|graduation)\b/.test(q)) {
    return respond('experience', `${education.degree} in ${education.major}, ${education.college} (${education.duration}). CGPA ${education.cgpa}.`);
  }
  if (/\b(certifications?|credentials?|oracle)\b/.test(q)) {
    return respond('experience', profile.certifications.map(cert => cert.name).join(' · '));
  }
  if (/\b(skills?|technologies|tech stack|languages?|frameworks?)\b/.test(q)) {
    return respond('skills', skills.slice(0, 3).map(group => group.skills.slice(0, 5).join(', ')).join(' · '));
  }
  if (/\b(oauth|sso|authentication|authorization|auth)\b/.test(q)) {
    return respond('experience', experience.highlights.find(line => /oauth/i.test(line)) ?? experience.highlights[0]);
  }
  if (/\bsalescode\b/.test(q)) return respond('experience', experienceSummary);
  if (/\b(ai|ml|llms?|rag|langgraph|machine learning|artificial intelligence)\b/.test(q)) {
    return respond('ai', [logs, sql].map(p => p && `${projectNames[p.id] ?? p.title} — ${p.tagline}`).filter(Boolean).join('\n'));
  }
  if (/\b(experience|employment|journey|career|job|work history)\b/.test(q)) {
    return respond('experience', experienceSummary);
  }
  if (/\b(back[ -]?end|microservices?|spring|rest|java|apis?)\b/.test(q)) {
    return respond('backend', projectSummary(2));
  }
  const project = projectsData.find(p => q.includes(p.id) || q.includes(normalize(p.title)));
  if (project) return respond('projects', project.description);
  if (/\b(projects?|portfolio|work|built|building)\b/.test(q)) {
    return respond('projects', examples.map(p => projectNames[p.id] ?? p.title).join(' · '));
  }
  if (/\b(home|start|top)\b/.test(q)) return respond('home', 'Back to the introduction.');
  if (/\b(about|who|introduce|rudra|summary|background|yourself)\b/.test(q)) {
    return respond('about', profile.summary);
  }
  if (/\b(more|details?|explain|how|architecture|stack|it|that)\b/.test(q)) {
    if (previous === 'barternow' && barter) return respond(previous, barter.keyFeatures.join(' '));
    if (previous === 'experience') return respond(previous, experience.highlights.slice(1, 3).join(' '));
    if (previous === 'backend' && logs) return respond(previous, logs.description);
    if (previous === 'ai' && sql) return respond(previous, sql.description);
    if (previous === 'research' && research) return respond(previous, research.keyFeatures.join(' '));
  }
  return { text: 'I can look up Rudra’s work, skills and education. Try “Show me your backend projects” or “Open recruiter mode”.' };
}
