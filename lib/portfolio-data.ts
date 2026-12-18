/**
 * portfolio-data.ts — every word on the page lives here.
 * Source of truth: public/Hemang_Patel_Resume.pdf and each project's README.
 */

export type Project = {
  name: string
  tagline: string
  summary: string
  points: string[]
  stack: string[]
  live: string
  code: string
  image: { src: string; width: number; height: number; alt: string }
}

export const projects: Project[] = [
  {
    name: 'Veridata',
    tagline: 'AI data analyst',
    summary:
      'Ask a question about your data in plain English. Veridata writes and runs the query, then checks the result before showing it.',
    points: [
      'Cut confident wrong answers from 40% to 13% on a 15-question evaluation.',
      'Declines about 4 of 5 unanswerable questions instead of guessing.',
      'Runs 3 automatic checks before an AI judge reviews the answer.',
    ],
    stack: ['Python', 'FastAPI', 'DuckDB', 'Next.js'],
    live: 'https://veridata-tawny.vercel.app/',
    code: 'https://github.com/Hemang0710/Veridata',
    image: {
      src: '/projects/veridata.png',
      width: 980,
      height: 877,
      alt: 'Veridata showing a high-confidence answer with its SQL and the checks that passed',
    },
  },
  {
    name: 'AI Failure Investigation System',
    tagline: 'LLM monitoring',
    summary:
      'Tracks why AI responses fail in production, groups similar failures, and shows which model suits which task.',
    points: [
      'Reduced failure investigation time by about 40%.',
      'Classifies 9 failure types across 4 severity levels.',
      'Ranks models across 10 task types by reliability, cost and latency.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Streamlit'],
    live: 'https://ai-failure-investigation-system.streamlit.app/',
    code: 'https://github.com/Hemang0710/AI-Failure-Investigation-System',
    image: {
      src: '/projects/ai-failure.png',
      width: 2880,
      height: 1800,
      alt: 'AI Failure Investigation System dashboard overview with failure metrics by model',
    },
  },
  {
    name: 'Stream-AI',
    tagline: 'AI learning platform',
    summary:
      'Turns any article, video or PDF into review cards, and gives course creators AI tools for scripts and outlines.',
    points: [
      'Grades a learner’s explanation on 3 measures: accuracy, completeness and simplicity.',
      'Builds a personal review schedule that syncs to Google, Apple or Outlook Calendar.',
      'Locks an account after 5 failed sign-ins and rate-limits every API endpoint.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'OpenAI'],
    live: 'https://stream-ai-three.vercel.app/',
    code: 'https://github.com/Hemang0710/Learn-ai',
    image: {
      src: '/projects/learnai.png',
      width: 1897,
      height: 917,
      alt: 'Stream-AI learner dashboard',
    },
  },
]

export type Job = { role: string; company: string; place: string; period: string; points: string[] }

export const experience: Job[] = [
  {
    role: 'Software Engineer',
    company: 'Mercor',
    place: 'Remote',
    period: 'Jun 2026 – Present',
    points: [
      'Write code and solve engineering problems that support training and evaluating AI agents and models.',
      'Review agent and model outputs in a human-in-the-loop process, checking correctness and giving written feedback.',
      'Keep agents within set permissions and verify AI-generated code before it is accepted.',
    ],
  },
  {
    role: 'Full-Stack Engineer (Co-op)',
    company: 'PopIn',
    place: 'Toronto, ON',
    period: 'Apr 2025 – Nov 2025',
    points: [
      'Built 15 REST API endpoints for an event product used across 100+ events and 500+ users.',
      'Built a Python feature that predicts event attendance from registrations and past events, shown as live visuals for organizers.',
      'Wrote Python automation and data pipelines in an Agile team with code reviews and CI/CD.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Techmicra IT Solutions',
    place: 'Ahmedabad, India',
    period: 'Jan 2021 – Sep 2023',
    points: [
      'Built backend services and REST APIs in FastAPI, Node.js and TypeScript across 18+ client projects.',
      'Worked on an enterprise insurance platform used by about 800,000 people.',
      'Replaced a manual financial report with an automated pipeline serving live data in about 1 second.',
      'Set up authentication and role-based access, and designed and tuned relational databases.',
    ],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    group: 'AI & agents',
    items: ['Anthropic, OpenAI, Gemini APIs', 'Tool calling', 'RAG & embeddings', 'LangGraph', 'MCP', 'Evals & guardrails'],
  },
  { group: 'Backend', items: ['FastAPI', 'Node.js', 'REST API design', 'Authentication', 'Redis', 'PostgreSQL'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Docker', 'GitHub Actions', 'Railway', 'Kubernetes (basic)', 'Tracing & logging'] },
  { group: 'Data & testing', items: ['Data analysis', 'Databricks', 'Playwright', 'Vitest', 'Jest', 'pytest'] },
]

export const education = [
  {
    title: 'AI and Data Analytics Program',
    school: 'NPower Canada · Online',
    note: 'Oct 2026 – Present',
  },
  {
    title: 'Ontario Graduate Certificate, IT Solutions',
    school: 'Humber College, Toronto',
    note: 'Jan 2024 – Sep 2025 · GPA 3.9 / 4.0',
  },
  {
    title: 'B.E. Computer Engineering',
    school: 'Gujarat Technological University, India',
    note: 'Aug 2018 – Jul 2021 · GPA 3.8 / 4.0',
  },
]

export const certifications = [
  { name: 'Claude Code in Action', issuer: 'Anthropic', year: '2026' },
  { name: 'Google Prompting Essentials', issuer: 'Google' },
  { name: 'IBM Data Analyst Professional Certificate', issuer: 'IBM', year: 'Nov 2026 – Present' },
  { name: 'Databricks Fundamentals', issuer: 'Databricks', year: '2026' },
  { name: 'AI Skills Fest', issuer: 'Microsoft', year: '2026' },
  { name: 'Prompt Engineering for GenAI', issuer: 'LinkedIn', year: '2025' },
]
