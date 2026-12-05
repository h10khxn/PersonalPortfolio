import type { ReactNode } from 'react';
import { Stage, Tag } from './ui';

const skills = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "Bash / Shell", "PowerShell", "PHP", "HTML / CSS"],
    description: "The languages I build and automate with"
  },
  {
    category: "Data Engineering",
    items: ["ETL Pipelines", "SQLite", "MySQL", "Relational DB Design", "Pydantic", "Data Validation", "Data-Quality Testing", "Web Scraping"],
    description: "Collecting, validating and modelling messy real-world data"
  },
  {
    category: "AI / ML",
    items: [
      "Claude API (Batch, Prompt Caching)",
      "LLM Structured Outputs",
      "Prompt Engineering",
      "LLM Evaluation",
      "Claude Code Subagents",
      "MediaPipe",
      "Markov Models",
      "BART (NLP)",
      "QLoRA (exploring)",
    ],
    description: "Putting LLMs and models to work, then checking their output"
  },
  {
    category: "Web & Backend",
    items: ["React", "Node.js", "REST APIs", "Streamlit", "Tailwind CSS", "Netlify"],
    description: "Dashboards, APIs and front ends"
  },
  {
    category: "Testing & DevOps",
    items: ["pytest", "Regression Testing", "End-to-End Testing", "GitHub Actions", "Jenkins CI/CD", "Docker", "Kubernetes", "Git / GitHub", "Linux"],
    description: "Shipping changes safely with tests and CI"
  },
  {
    category: "Controls & Automation",
    items: [
      "SCADA / HMI",
      "ADMS / EMS / DMS",
      "GE D20 / D25 RTUs",
      "Eaton SMP SG4250 / SG4260 Gateways",
      "DNP3",
      "IEC 61850",
      "TCP/IP & UDP",
      "Commissioning",
      "NERC CIP / NPCC / IESO",
    ],
    description: "Power-grid control systems from field device to control room"
  },
];

const itemCount = skills.reduce((n, s) => n + s.items.length, 0);

/** `children` renders under the table (the tech logo strip). */
export default function Skills({ children }: { children?: ReactNode }) {
  return (
    <Stage
      index="03"
      name="Schema"
      log={`${skills.length} groups, ${itemCount} skills`}
      title="What I work with"
      description="Languages, data and LLM tooling, web back ends, testing, and power-grid control systems."
    >
      <dl className="divide-y divide-ink/15 border-y-2 border-ink">
        {skills.map((skill) => (
          <div key={skill.category} className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[17rem_1fr]">
            <dt>
              <span className="block font-semibold text-ink">{skill.category}</span>
              <span className="mt-1 block text-[15px] leading-snug text-steel">{skill.description}</span>
            </dt>
            <dd className="flex flex-wrap content-start gap-1.5">
              {skill.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      {children}
    </Stage>
  );
}
