import { useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowLeft, Globe, Github } from 'lucide-react';
import { Stage, Tag, cardClass, buttonSecondary } from './ui';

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
    description: "Webcam game built for my booth at Ontario Tech's Reverse Career Fair (Oct 7, 2026). MediaPipe hand tracking reads the player's gesture, and the AI predicts each player's next move from crowd statistics and per-player Markov models. A commit-reveal step locks in the AI's move before the player shows theirs, so it can't cheat. I raised gesture recognition accuracy to about 93% (rock), 96% (paper) and 81% (scissors) by analyzing labelled playtest data and fixing each failure mode. The booth screen linked to my link hub with a QR code.",
    tech: ["Python", "MediaPipe", "Markov Models", "Computer Vision"],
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
    summary: "This site: a React + TypeScript SPA with a blog, GitHub activity feed, CI and Netlify deploys.",
    description: "Designed and built this portfolio from scratch: a React + TypeScript SPA laid out as a process-flow diagram, with a blog, a cached GitHub activity feed, and CI through GitHub Actions with deploys on Netlify. Researched web security (SQL injection, XSS, SSRF) and shipped security headers and a content security policy.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Netlify"],
    image: "/logo-card.webp",
    date: "2025",
    links: {
      live: "https://hamdankhan.dev",
    }
  },
];

// Amber is reserved for unfinished work (e.g. "Exploration", "In progress")
const StatusBadge = ({ status }: { status: string }) => (
  <span className="inline-flex items-center gap-1.5 font-condensed text-[13px] font-semibold text-alarm-text">
    <span className="h-2 w-2 rounded-full border-2 border-alarm" />
    {status}
  </span>
);

/** Year and/or status, whichever the project has. */
const Meta = ({ project }: { project: Project }) =>
  project.date || project.status ? (
    <div className="flex items-center gap-3 font-condensed text-[14px] text-steel">
      {project.date && <span>{project.date}</span>}
      {project.status && <StatusBadge status={project.status} />}
    </div>
  ) : null;

/** Photos are toned to the process blue so stock images and screenshots read as one set. */
const ToneImage = ({ src, className = '' }: { src: string; className?: string }) => (
  <div className={`relative overflow-hidden bg-process-deep ${className}`}>
    <img
      src={src}
      alt=""
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-luminosity contrast-110 grayscale transition-[filter] duration-300 group-hover:grayscale-0"
    />
  </div>
);

// Projects with these ids are shown large, above the table.
const FEATURED_IDS = [1, 2];

const FeaturedCard = ({ project }: { project: Project }) => (
  <Link
    to={`/project/${project.id}`}
    className={`group flex flex-col overflow-hidden ${cardClass} transition-colors hover:border-ink/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-process`}
  >
    <ToneImage src={project.image} className="aspect-[16/9] border-b border-ink/15" />
    <div className="flex flex-1 flex-col p-6 sm:p-7">
      <Meta project={project} />
      <h3 className="mt-2 font-expanded text-xl font-bold leading-tight tracking-[-0.01em] text-ink group-hover:text-process sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-steel">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 5).map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>
    </div>
  </Link>
);

/** One row of the records table; the whole row opens the project. */
const ProjectRow = ({ project }: { project: Project }) => (
  <li>
    <Link
      to={`/project/${project.id}`}
      className="group grid gap-x-8 gap-y-2 px-1 py-5 transition-colors hover:bg-plate focus:outline-none focus-visible:bg-plate sm:px-4 md:grid-cols-[1fr_15rem_7rem]"
    >
      <div>
        <h3 className="font-semibold text-ink group-hover:text-process group-hover:underline decoration-2 underline-offset-4">
          {project.title}
        </h3>
        <p className="mt-1 text-[15px] leading-relaxed text-steel">{project.summary}</p>
      </div>
      <p className="font-condensed text-[14px] leading-relaxed text-steel md:pt-0.5">
        {project.tech.slice(0, 3).join(', ')}
      </p>
      <div className="md:pt-0.5 md:text-right">
        <Meta project={project} />
      </div>
    </Link>
  </li>
);

// ─── Main Component ──────────────────────────────────────────────────────────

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

  // Opening a project shows its record in place, so bring it into view.
  useEffect(() => {
    if (id) document.getElementById('projects')?.scrollIntoView();
  }, [id]);

  // ── Detail view ────────────────────────────────────────────────────────────
  if (project) {
    return (
      <Stage
        index="02"
        name="Transform"
        log="Project record"
        title={project.title}
        aside={
          <button
            onClick={() => {
              navigate('/');
              requestAnimationFrame(() => document.getElementById('projects')?.scrollIntoView());
            }}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-process underline decoration-2 underline-offset-4 hover:text-process-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-process"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </button>
        }
      >
        <article className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div className="max-w-2xl">
            <Meta project={project} />
            <p className="mt-3 text-[17px] leading-[1.7] text-steel">{project.description}</p>

            {project.links && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.live && (
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                    <Globe className="h-4 w-4" />
                    Open live site
                  </a>
                )}
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                    <Github className="h-4 w-4" />
                    View code
                  </a>
                )}
              </div>
            )}
          </div>

          <aside>
            <ToneImage src={project.image} className={`group aspect-[4/3] ${cardClass}`} />
            <p className="mt-6 font-condensed text-[15px] font-semibold text-ink">Built with</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </aside>
        </article>
      </Stage>
    );
  }

  // ── Overview ───────────────────────────────────────────────────────────────
  const featured = FEATURED_IDS.map((fid) => projects.find((p) => p.id === fid)).filter(
    (p): p is Project => Boolean(p)
  );
  const rest = projects.filter((p) => !FEATURED_IDS.includes(p.id));

  return (
    <Stage
      index="02"
      name="Transform"
      log={`${projects.length} projects, ${featured.length} featured`}
      title="Things I've built"
      description="Select a project for the full write-up."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((p) => (
          <FeaturedCard key={p.id} project={p} />
        ))}
      </div>

      <div className="mt-14">
        <div className="hidden gap-x-8 border-b-2 border-ink px-4 pb-2 font-condensed text-[14px] font-semibold text-ink md:grid md:grid-cols-[1fr_15rem_7rem]">
          <span>Project</span>
          <span>Built with</span>
          <span className="text-right">Year or status</span>
        </div>
        <ul className="divide-y divide-ink/15 border-b border-ink/15 border-t-2 border-t-ink md:border-t-0">
          {rest.map((p) => (
            <ProjectRow key={p.id} project={p} />
          ))}
        </ul>
      </div>
    </Stage>
  );
}
