// Everything the page says. The resume holds the full history; keep this short.
declare const __HAS_RESUME__: boolean

export const intro = {
  name: 'Harsh Kaushik',
  headline: 'Full stack and AI engineer building .NET backends, React front ends and AI agents.',
  now: '5+ years of experience, now a Senior Consultant at Daimler Truck Innovation Center India in Bengaluru.',
}

const resume = { label: 'Resume (PDF)', href: './harsh-kaushik-resume.pdf' }

export const links = [
  ...(__HAS_RESUME__ ? [resume] : []),
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harshkaushik123/' },
  { label: 'GitHub', href: 'https://github.com/kaushikharsh' },
  { label: 'Email', href: 'mailto:kaushikharsh9897@gmail.com' },
]

// Shown with the queue demo.
export const mainStory = {
  title: 'About 90% more throughput',
  detail:
    'At atmosol, I built event-driven processing on Azure Service Bus for a platform that generates websites with AI. I also cut its database I/O latency by about 90%. Send some requests to see why a queue helps.',
}

export const stories = [
  {
    title: 'AI that starts from what you know',
    detail:
      'A planning tool that reuses earlier work on similar items and asks AI only about the differences. People approve the final result.',
  },
  {
    title: 'Building now: AI document review',
    detail:
      'An agentic workflow that reads PDFs, images and spreadsheets and checks them against set rules, so people spend less time on manual review.',
  },
  {
    title: 'AI models, set up and running',
    detail: 'I set up and deploy AI models in Azure AI Foundry, then connect them to the apps that use them.',
  },
  {
    title: 'AI that builds web pages',
    detail: 'At atmosol, I built the AI agent that creates UI templates and a custom chat on GPT models.',
  },
]

// Oldest first: the courier drives from the first job to the current one.
export const jobs = [
  {
    company: 'Cognizant',
    role: 'Intern, then Junior Software Engineer',
    years: '2021 to 2023',
    summary: 'Built .NET Core APIs and a four-service ecommerce application.',
  },
  {
    company: 'atmosol',
    role: 'Software Engineer L2',
    years: '2023 to 2025',
    summary: 'Built an AI website generation platform with .NET Core, Angular and GPT APIs.',
  },
  {
    company: 'Daimler Truck',
    role: 'Senior Consultant, full stack and AI engineering',
    years: '2025 to now',
    summary: 'Own two enterprise products, lead a two-person team, and build AI tools that cut manual work.',
  },
]

export const stack = [
  'C#',
  'ASP.NET Core',
  'Azure',
  'Azure Service Bus',
  'Azure AI Foundry',
  'SQL Server',
  'PostgreSQL',
  'React',
  'TypeScript',
  'GPT APIs',
  'MCP',
]
