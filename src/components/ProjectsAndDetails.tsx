import { Link, useParams, useNavigate } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowLeft, ArrowRight, Globe, Github } from 'lucide-react';
import { Container, SectionBody, SectionHeader, Reveal, Tag, cardClass } from './ui';

interface Project {
  id: number;
  title: string;
  /** One or two lines shown on the project card. */
  summary: string;
  /** Full write-up shown on the /project/:id detail page. */
  description: string;
  tech: string[];
  image: string;
  date?: string;
  status?: string;
  links?: {
    live?: string;
    github?: string;
  };
}

const projects: Project[] = [
  {
    id: 1,
    title: "Nuclear Workforce Skill Demand Pipeline",
    summary: "Daily Python + Claude Batch API pipeline that turns 2,300+ job postings into 25,000+ competency records, with a Streamlit dashboard for Ontario Tech's Office of the President.",
    description: "Sole developer of a daily Python data pipeline for Ontario Tech's Office of the President. It discovers job postings from multiple job sites and Wayback Machine archives, then deduplicates, validates and loads 2,300+ postings into a SQLite relational database. The Anthropic Claude Batch API, with prompt engineering and Pydantic schema-validated structured outputs, extracts 25,000+ competency records, normalized into ~80 skill themes with NOC 2021 occupation tagging. Batching, prompt caching and per-run cost caps keep spend down. A read-only Streamlit dashboard covers skill demand, geography and employers, plus a Transition Matcher that shows workers from adjacent sectors (including military/CAF) which skills they already have and which nuclear-specific gaps remain. I caught an LLM contamination bug where a worked example in my own prompt was echoed into about 30 unrelated outputs, traced the root cause, and added an automated contamination check, a prompt-safety lint and a human review queue. Reliability and quality: isolated pipeline stages, run logs, data-quality checks, robots.txt compliance and backoff for every scraper, a fixtures-only pytest regression suite, and GitHub Actions CI with coverage on every push and pull request. Presented to the university President and handed off to university IT with schema and operating docs.",
    tech: ["Python", "Claude API (Batch)", "Pydantic", "SQLite", "Streamlit", "pytest", "GitHub Actions", "Web Scraping"],
    image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=800",
    date: "2026",
  },
  {
    id: 2,
    title: "Rock-Paper-Scissors vs. a Move-Predicting AI",
    summary: "Webcam Rock-Paper-Scissors game for a career fair booth: MediaPipe hand tracking against an AI that predicts your next move with Markov models.",
    description: "Webcam game built for my booth at Ontario Tech's Reverse Career Fair (Oct 7, 2026). MediaPipe hand tracking reads the player's gesture, and the AI predicts each player's next move from crowd statistics and per-player Markov models. A commit-reveal step locks in the AI's move before the player shows theirs, so it can't cheat. I raised gesture recognition accuracy to about 93% (rock), 96% (paper) and 81% (scissors) by analyzing labelled playtest data and fixing each failure mode. The booth screen linked to my link hub with a QR code. Built with Claude Code.",
    tech: ["Python", "MediaPipe", "Markov Models", "Computer Vision", "Claude Code"],
    image: "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&q=80&w=800",
    date: "2026",
  },
  {
    id: 3,
    title: "LLM Fine-Tuning with QLoRA",
    summary: "Ongoing exploration of fine-tuning 12B open models with 4-bit QLoRA adapters on rented RunPod GPUs.",
    description: "An ongoing exploration of fine-tuning 12B-parameter open models (Mistral Nemo, Gemma 3, LLaMA 3.2) with QLoRA, using RunPod GPU instances and Hugging Face tooling. The goal is to learn the full workflow end to end: preparing data, configuring 4-bit quantized adapters, training on rented GPUs and evaluating the results.",
    tech: ["QLoRA", "Hugging Face", "RunPod", "Mistral Nemo", "Gemma 3", "LLaMA 3.2"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    status: "Exploration",
  },
  {
    id: 4,
    title: "Automated Rail System Log Analyzer",
    summary: "Python and shell parsing of rail diagnostic logs, summarized with BART; flagged every defect across 50+ outputs.",
    description: "Parsed raw rail system diagnostic logs with Python and shell scripts, then summarized the results with BART transformer models. Identified 100% of defects across 50+ diagnostic outputs and cut manual inspection by 70%.",
    tech: ["Python", "Shell", "NLP", "BART"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Intelligent Route Planning Agent",
    summary: "Course project comparing UCS, A* and Greedy Best-First search on generated campus graphs; I led the team and built the graph generator.",
    description: "SOFE 3720 (Intro to AI) group project comparing Uniform Cost Search, A* and Greedy Best-First search on synthetic Euclidean campus graphs of 12 to 25 nodes. I led the team of four and owned graph development, writing the synthetic graph generator; teammates handled visualization, algorithms and benchmarking.",
    tech: ["Python", "A* Search", "UCS", "Greedy Search", "Graph Generation"],
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800",
    date: "Fall 2026",
  },
  {
    id: 10,
    title: "Afiq Technology Solutions Website",
    summary: "Static website for a consulting firm, built with HTML, CSS and JavaScript and hosted on Netlify, with a dark navy and cyan design.",
    description: "Designed and built a static marketing website for Afiq Technology Solutions, a technology consulting firm, using plain HTML, CSS and JavaScript, hosted on Netlify. The site uses a dark navy and cyan design and presents the firm's work through anonymized case studies. After deployment I resolved the site's DNS, SSL and Google Search Console issues.",
    tech: ["HTML", "CSS", "JavaScript", "Netlify", "DNS", "Google Search Console"],
    image: "/afiq-site.svg",
  },
  {
    id: 6,
    title: "Hospital Laboratory Database System",
    summary: "Hospital lab web app that automates test ordering, results and billing on a MySQL database and PHP REST API.",
    description: "Led development of a hospital lab management web app (course project) that automates test ordering, result processing and billing, backed by a MySQL database and a PHP REST API.",
    tech: ["PHP", "REST API", "MySQL", "SQL", "JavaScript", "HTML", "CSS"],
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    date: "2024",
  },
  {
    id: 7,
    title: "Weather App",
    summary: "React + TypeScript weather app with forecasts for any city and a favourites list on the home page.",
    description: "Developed a weather app that displays the current weather and forecast for any location around the world. Favorited cities displayed on main page. Used a Rest API to fetch weather data.",
    tech: ["React", "TypeScript", "Tanstack Query", "Tailwind CSS", "OpenWeatherMap Rest API"],
    image: '/skycast.webp',
    date: '2024',
    links: {
      live: "https://skycastweathernet.netlify.app/",
    }
  },
  {
    id: 8,
    title: "2D Tower Defense Game",
    summary: "Browser tower defense game with dynamic enemy waves and resource management.",
    description: "Developed a Tower Defense game with HTML, CSS, and JavaScript, focusing on strategic gameplay, dynamic enemy waves, and resource management.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800",
    date: "2023",
  },
  {
    id: 9,
    title: "Personal Portfolio",
    summary: "This site: a React + TypeScript SPA with a blog, GitHub activity feed and Netlify CI/CD.",
    description: "Designed and built this portfolio from scratch — a React + TypeScript SPA with a video hero, teal/cyan dark theme, responsive project grid, blog section, GitHub activity feed, and CI/CD deployment via Netlify. Researched web security (SQL injection, XSS, SSRF) and shipped security headers and a content security policy.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Netlify"],
    image: "/logo-card.webp",
    date: "2025",
    links: {
      live: "https://hamdankhan.dev",
    }
  },
];

// Small label for unfinished work (e.g. "Exploration", "In progress")
const StatusBadge = ({ status }: { status: string }) => (
  <span className="rounded-md border border-amber-400/30 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-amber-300">
    {status}
  </span>
);

const Meta = ({ project }: { project: Project }) =>
  project.date || project.status ? (
    <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
      {project.date && <span>{project.date}</span>}
      {project.status && <StatusBadge status={project.status} />}
    </div>
  ) : null;

// ─── Project Card ────────────────────────────────────────────────────────────

// Projects with these ids get a larger, two-column card on desktop.
const FEATURED_IDS = [1, 2];

const ProjectCard = ({ project, featured, index }: {
  project: Project;
  featured: boolean;
  index: number;
}) => {
  const techLimit = featured ? 5 : 3;
  // The second featured card sits on the right on desktop so the grid zig-zags.
  const placement = featured
    ? `sm:col-span-2 ${project.id === FEATURED_IDS[1] ? 'lg:col-start-2' : ''}`
    : '';

  return (
    <Reveal className={placement} delay={Math.min(index, 4) * 0.04}>
      <Link
        to={`/project/${project.id}`}
        className={`group flex h-full flex-col overflow-hidden ${cardClass} transition-colors duration-200 hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
          featured ? 'md:flex-row' : ''
        }`}
      >
        <div className={`relative flex-shrink-0 overflow-hidden border-white/10 bg-zinc-900 ${featured ? 'aspect-video border-b md:aspect-auto md:min-h-[260px] md:w-1/2 md:border-b-0 md:border-r' : 'aspect-video border-b'}`}>
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity duration-200 group-hover:opacity-100"
          />
        </div>

        <div className={`flex flex-1 flex-col ${featured ? 'p-6 sm:p-7' : 'p-5'}`}>
          {featured && (
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-400">Featured</p>
          )}
          <Meta project={project} />
          <h3 className={`font-semibold leading-snug text-white ${featured ? 'text-xl sm:text-2xl' : 'text-lg'}`}>
            {project.title}
          </h3>
          <p className={`mt-2 mb-5 text-sm leading-relaxed text-zinc-400 ${featured ? 'line-clamp-3' : 'line-clamp-2'}`}>
            {project.summary}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-1.5">
            {project.tech.slice(0, techLimit).map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
            {project.tech.length > techLimit && (
              <span className="text-xs text-zinc-500">+{project.tech.length - techLimit}</span>
            )}
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors group-hover:text-teal-400">
            View details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
};

// ─── Main Component ──────────────────────────────────────────────────────────

const linkButton =
  'inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400';

export default function ProjectsAndDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = id ? projects.find((p) => p.id.toString() === id) : undefined;
  // This component renders on both "/" and "/project/:id", so it owns the
  // page meta for both: project pages get their own, "/" gets the defaults.
  usePageMeta(
    project
      ? { title: project.title, description: project.summary, path: `/project/${project.id}` }
      : { path: '/' }
  );

  // ── Detail view ────────────────────────────────────────────────────────────
  if (project) {
    return (
      <div className="min-h-screen py-20 sm:py-24">
        <Container className="max-w-3xl">
          <button
            onClick={() => navigate('/')}
            className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white focus:outline-none focus-visible:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </button>

          <Reveal>
            <div className={`overflow-hidden ${cardClass}`}>
              <div className="aspect-video border-b border-white/10 bg-zinc-900">
                <img src={project.image} alt="" className="h-full w-full object-cover" />
              </div>

              <div className="p-6 sm:p-8">
                <Meta project={project} />
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-4 leading-relaxed text-zinc-400">{project.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>

                {project.links && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.live && (
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={linkButton}>
                        <Globe className="h-4 w-4" />
                        Live site
                      </a>
                    )}
                    {project.links.github && (
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={linkButton}>
                        <Github className="h-4 w-4" />
                        View code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </Container>
      </div>
    );
  }

  // ── Grid view ──────────────────────────────────────────────────────────────
  return (
    <SectionBody>
      <SectionHeader
        eyebrow="Projects"
        title="Things I've built"
        description="Open any card for the full write-up."
      />
      {/* Featured cards span two columns from the sm breakpoint up */}
      <div className="grid grid-flow-row-dense grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} featured={FEATURED_IDS.includes(p.id)} />
        ))}
      </div>
    </SectionBody>
  );
}
