export const actions = [
  'backend', 'ai', 'experience', 'compare', 'projects', 'skills', 'barternow',
  'resume', 'recruiter', 'rebuild', 'research', 'contact', 'about', 'home',
] as const;

export type PortfolioAction = (typeof actions)[number];
export type Answer = { text: string; action?: PortfolioAction };
export type Turn = Answer & { question: string };

export function isAction(value: unknown): value is PortfolioAction {
  return actions.some(action => action === value);
}

export const suggestions = [
  'Show me your backend projects',
  'Explain your AI experience',
  'Show your professional journey',
  'Compare your projects',
  'Show your technical skills',
  'Explain BarterNow architecture',
  'Download your resume',
  'Open recruiter mode',
  'Rebuild this portfolio',
];
