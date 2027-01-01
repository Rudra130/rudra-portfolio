'use client';

import { useState } from 'react';
import { Braces, BrainCircuit, Cloud, Database, Network, Server, Wrench } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { profileData } from '@/data/profile';

function skillsIn(...names: string[]) {
  return profileData.skills.filter(group => names.includes(group.category)).flatMap(group => group.skills);
}

const cloud = profileData.certifications.flatMap(cert => cert.skills?.filter(skill => skill.startsWith('OCI ')) ?? []);
const groups = [
  { label: 'Languages', icon: Braces, skills: skillsIn('Languages') },
  { label: 'Backend', icon: Server, skills: skillsIn('Backend & Systems') },
  { label: 'Databases', icon: Database, skills: skillsIn('Databases & Cache') },
  { label: 'Artificial Intelligence', icon: BrainCircuit, skills: skillsIn('Applied AI') },
  { label: 'Cloud & DevOps', icon: Cloud, skills: [...cloud, ...skillsIn('Observability')] },
  { label: 'Tools & UI', icon: Wrench, skills: skillsIn('Tools', 'Frontend & UI') },
];

function Branches({ skills, side }: { skills: string[]; side: 'left' | 'right' }) {
  const endX = side === 'left' ? 0 : 100;
  return (
    <>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="skill-wires" aria-hidden>
        {skills.map((skill, i) => {
          // End each wire on the middle of its corresponding equal-height grid row.
          const y = (i + 0.5) * 100 / skills.length;
          return (
            <path
              key={skill} data-connection pathLength={1}
              vectorEffect="non-scaling-stroke"
              d={`M50 50 C${endX === 0 ? 22 : 78} 50 ${endX === 0 ? 28 : 72} ${y} ${endX} ${y}`}
            />
          );
        })}
      </svg>
      <ul className={`skill-nodes skill-nodes-${side}`}>
        {skills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
    </>
  );
}

export function Skills() {
  const [active, setActive] = useState('Backend');
  const reduced = useReducedMotion();
  const group = groups.find(item => item.label === active) ?? groups[0];
  const Icon = group.icon;
  const split = Math.ceil(group.skills.length / 2);

  return (
    <section id="skills" className="wrap content-section skills-network" aria-labelledby="skills-title">
      <h2 id="skills-title" className="section-title" data-assemble><Network aria-hidden /> Skills</h2>
      <div className="skill-layout">
        <div role="group" aria-label="Skill categories" className="skill-categories" data-assemble>
          {groups.map(({ label, icon: CategoryIcon }) => (
            <button key={label} type="button" aria-pressed={active === label}
              aria-controls="skill-chart" onClick={() => setActive(label)}>
              <CategoryIcon size={18} aria-hidden />
              {label}
            </button>
          ))}
        </div>
        <div id="skill-chart" className="skill-chart" aria-live="polite" aria-atomic="true" data-assemble>
          <AnimatePresence initial={false}>
            <motion.div key={active} className="skill-map"
              initial={reduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.24 }}>
              <span className="sr-only">{active}</span>
              <Branches side="left" skills={group.skills.slice(0, split)} />
              <span className="skill-hub"><Icon size={26} aria-hidden /></span>
              <Branches side="right" skills={group.skills.slice(split)} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <noscript>
        {groups.map(({label, skills}) => <p key={label}><strong>{label}</strong> · {skills.join(', ')}</p>)}
      </noscript>
    </section>
  );
}
