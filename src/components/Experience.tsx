import { SectionBody, SectionHeader, Reveal, Tag } from './ui';

// ─── Data ──────────────────────────────────────────────────────────────────────
// Add new roles here; the list renders them automatically.

const experiences = [
  {
    id: 'ontario-tech',
    company: 'Ontario Tech University · Office of the President',
    role: 'Jr. Data Analyst',
    type: 'University work program',
    period: 'Sep 2026 – Apr 2027',
    duration: '8 Months',
    location: 'Oshawa, ON',
    current: true,
    groups: [
      {
        name: 'Data Pipeline',
        items: [
          'Sole developer of a daily Python pipeline that discovers job postings from multiple job sites and Wayback Machine archives, then deduplicates, validates and loads 2,300+ postings into a SQLite relational database.',
          'Isolated pipeline stages so one failure does not stop the rest, with run logs, data-quality checks (schema conformance, foreign-key integrity, daily size guard), a locked production runner, and robots.txt compliance and backoff for every scraper.',
        ],
      },
      {
        name: 'LLM Extraction',
        items: [
          'Integrated the Anthropic Claude Batch API with prompt engineering and Pydantic schema-validated structured outputs to extract 25,000+ competency records, cutting cost with batching, prompt caching and per-run cost caps.',
          'Normalized competencies into ~80 skill themes and added NOC 2021 occupation tagging.',
          'Caught an LLM contamination bug where a worked example in my own prompt was echoed into about 30 unrelated outputs; traced the root cause and added an automated contamination check, a prompt-safety lint and a human review queue.',
        ],
      },
      {
        name: 'Dashboard & Quality',
        items: [
          'Built a read-only Streamlit dashboard (skill demand, geography, employers) and a Transition Matcher that shows workers from adjacent sectors, including military/CAF, which skills they already have and which nuclear-specific gaps remain.',
          'Wrote a fixtures-only pytest regression suite and GitHub Actions CI with coverage on every push and pull request; worked in feature branches with tests first and code review.',
          'Gathered requirements from non-technical stakeholders, presented the dashboard to the university President, and wrote schema and operating docs for the hand-off to university IT.',
          'Now collecting data (Statistics Canada, student award data) for a model that predicts Ontario Tech’s next Maclean’s ranking.',
        ],
      },
    ],
    stack: [
      'Python',
      'Claude API',
      'Pydantic',
      'SQLite',
      'Streamlit',
      'pytest',
      'GitHub Actions',
    ],
  },
  {
    id: 'hydro-one',
    company: 'Hydro One Networks Inc.',
    role: 'Protection, Control & Automation Co-op',
    type: 'Co-op',
    period: 'Sep 2025 – Aug 2026',
    duration: '1 Year',
    location: 'Ontario, Canada',
    current: false,
    groups: [
      {
        name: 'SCADA Testing & Leadership',
        items: [
          'Appointed Senior Co-op to lead the Point Verification team: directed field commissioning, site scheduling and resource allocation, and owned team deliverables in weekly sprint meetings.',
          'Tested SCADA/HMI alarms, controls and telemetry end to end across 50+ transmission stations, simulating values at field devices or through the gateway web HMI and verifying they reached ADMS and EMS cleanly.',
          'Onboarded and trained new co-ops and new graduates on point verification, safety protocols and protocol troubleshooting.',
        ],
      },
      {
        name: 'RTU & Gateway Programming',
        items: [
          'Programmed GE D20 and D25 RTUs with senior engineer support: firmware control logic, I/O point mapping and state-machine interlocking for breakers, transformers and station auxiliary systems.',
          'Set up "best-of" logic on Eaton SMP gateways to select between redundant A and B protection relays from different vendors, so SCADA never lost values.',
          'Executed firmware deployments and dual-system regression tests across live and backup databases.',
        ],
      },
      {
        name: 'Networking & Standards',
        items: [
          'Configured TCP/IP and UDP links for DNP3 and IEC 61850, and diagnosed issues with Linux CLI tools and event logs; tested and troubleshot SEL and Siemens protective relays.',
          'Wrote functional specifications, produced and reviewed schematics, control logic diagrams and SOPs, and audited documentation to NERC CIP, NPCC and IESO standards.',
        ],
      },
    ],
    stack: [
      'SCADA / HMI',
      'GE D20 / D25 RTUs',
      'Eaton SMP',
      'DNP3',
      'IEC 61850',
      'Linux',
      'NERC CIP',
    ],
  },
  {
    id: 'wouessi-digital',
    company: 'Wouessi Digital',
    role: 'Software Engineer Intern',
    type: 'Internship',
    period: 'Mar 2025 – Apr 2025',
    duration: '2 Months',
    location: 'Toronto, ON',
    current: false,
    groups: [
      {
        name: 'Data Pipelines',
        items: [
          'Built TypeScript and Node.js data pipelines that extracted, cleaned and structured 7,000+ federal IT procurement records.',
          'Served the structured data to front-end dashboards through REST APIs.',
        ],
      },
      {
        name: 'CI/CD',
        items: [
          'Automated testing, linting and Docker builds in a Jenkins CI/CD pipeline with Kubernetes deployments.',
          'Tracked work in Jira.',
        ],
      },
    ],
    stack: [
      'TypeScript',
      'Node.js',
      'REST APIs',
      'Jenkins',
      'Docker',
      'Kubernetes',
    ],
  },
];

// ─── Component ─────────────────────────────────────────────────────────────────

type Role = (typeof experiences)[number];

export default function Experience() {
  return (
    <SectionBody>
      <SectionHeader
        eyebrow="Experience"
        title="Where I've worked"
        description="Data engineering, LLM pipelines and power-grid control systems."
      />
      <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
        {experiences.map((exp) => (
          <RoleEntry key={exp.id} exp={exp} />
        ))}
      </div>
    </SectionBody>
  );
}

function RoleEntry({ exp }: { exp: Role }) {
  return (
    <Reveal className="grid gap-4 py-10 md:grid-cols-[13rem_1fr] md:gap-10">
      {/* Left: when and where */}
      <div className="text-sm text-zinc-500 space-y-1">
        <p className="font-medium text-zinc-300">{exp.period}</p>
        <p>{exp.duration} · {exp.type}</p>
        <p>{exp.location}</p>
        {exp.current && (
          <p className="inline-flex items-center gap-1.5 pt-1 text-teal-400">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
            Current
          </p>
        )}
      </div>

      {/* Right: role, grouped highlights, stack */}
      <div>
        <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
        <p className="mt-1 text-zinc-400">{exp.company}</p>

        <div className="mt-6 space-y-6">
          {exp.groups.map((group) => (
            <div key={group.name}>
              <h4 className="text-sm font-semibold text-zinc-200">{group.name}</h4>
              <ul className="mt-2 space-y-2">
                {group.items.map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-zinc-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {exp.stack.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
