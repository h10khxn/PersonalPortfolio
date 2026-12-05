import { SectionBody, SectionHeader, Reveal, Tag, cardClass } from './ui';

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
      "Eaton SMP Gateways",
      "DNP3",
      "IEC 61850",
      "TCP/IP & UDP",
      "Commissioning",
      "NERC CIP / NPCC / IESO",
    ],
    description: "Power-grid control systems from field device to control room"
  },
];

export default function Skills() {
  return (
    <SectionBody className="pb-10 sm:pb-12">
      <SectionHeader
        eyebrow="Skills"
        title="What I work with"
        description="Languages, data and LLM tooling, web back ends, testing, and power-grid control systems."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => (
          <Reveal key={skill.category} delay={Math.min(i, 5) * 0.04} className={`${cardClass} p-6`}>
            <h3 className="text-base font-semibold text-white">{skill.category}</h3>
            <p className="mt-1 text-sm text-zinc-500">{skill.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {skill.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </SectionBody>
  );
}
