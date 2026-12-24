import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../../../data/profile';
import type { Portfolio2DThemeTokens } from '../portfolio2dTheme';

interface MinimalEducationSectionProps {
  t: Portfolio2DThemeTokens;
}

export const MinimalEducationSection: React.FC<MinimalEducationSectionProps> = ({ t }) => {
  const { education, certifications } = profileData;

  return (
    <section id="education" className={`pt-14 pb-16 border-t scroll-mt-20 ${t.line}`}>
      <h2 className={`text-xs font-mono uppercase tracking-[0.14em] mb-8 ${t.muted}`}>
        Education & Certifications
      </h2>

      <div className={`border-t ${t.line}`}>
        {/* Degree */}
        <div
          className={`py-4 border-b grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-8 ${t.line}`}
        >
          <span className={`text-[13px] font-mono tabular-nums ${t.muted}`}>
            {education.duration}
          </span>
          <div>
            <h3 className={`text-[15px] font-display font-medium ${t.heading}`}>
              {education.degree} in {education.major}
            </h3>
            <p className={`text-[14px] mt-0.5 ${t.text}`}>
              {education.college} · {education.university}
            </p>
            <p className={`text-xs font-mono mt-1 ${t.subtle}`}>
              {education.location} · CGPA {education.cgpa}
            </p>
          </div>
        </div>

        {/* Scholarship */}
        <div
          className={`py-4 border-b grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-8 ${t.line}`}
        >
          <span className={`text-[13px] font-mono ${t.muted}`}>Scholarship</span>
          <div>
            <h3 className={`text-[15px] font-display font-medium ${t.heading}`}>
              National Means-cum-Merit Scholarship
            </h3>
            <p className={`text-[14px] mt-0.5 ${t.text}`}>
              Awarded on academic merit at the national level.
            </p>
          </div>
        </div>

        {/* Certifications */}
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className={`py-4 border-b grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-8 ${t.line}`}
          >
            <span className={`text-[13px] font-mono tabular-nums ${t.muted}`}>
              {cert.issueDate || cert.status}
              {cert.validUntil ? ` – ${cert.validUntil}` : ''}
            </span>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className={`text-[15px] font-display font-medium leading-snug ${t.heading}`}>
                  {cert.name}
                </h3>
                <p className={`text-[13px] font-mono mt-0.5 ${t.subtle}`}>
                  {cert.issuer} · {cert.status}
                </p>
                {cert.description && (
                  <p className={`text-[14px] leading-relaxed mt-1.5 ${t.text}`}>
                    {cert.description}
                  </p>
                )}
              </div>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`shrink-0 inline-flex items-center gap-1 text-xs font-mono underline underline-offset-4 transition-colors pt-0.5 ${t.link}`}
                  title="Verify official credential"
                >
                  <span>Verify</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
