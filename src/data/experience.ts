export interface Role {
  title: string;
  /** Employer and location, shown before the summary */
  where: string;
  summary: string;
  /** Shown as written, e.g. "Dec 2026 – present" */
  dates: string;
}

export const experience: Role[] = [
  {
    title: 'Retail Consultant (casual)',
    where: 'Optus, Northland',
    summary: 'Helping customers choose mobile, home internet and business plans.',
    dates: 'Dec 2026 – present',
  },
];
