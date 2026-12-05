import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Calendar, MapPin, Activity, Zap, Shield, Briefcase, Database, BrainCircuit } from 'lucide-react';

// ─── Data ──────────────────────────────────────────────────────────────────────
// Add new roles here — the timeline renders them automatically.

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
    dotColor: '#14b8a6',
    accentText: 'text-teal-400',
    accentBg: 'bg-teal-500/10',
    accentBorder: 'border-teal-500/20',
    accentGlow: 'rgba(20,184,166,0.18)',
    groups: [
      {
        name: 'Data Pipeline',
        icon: Database,
        iconBg: 'bg-teal-500/15',
        iconText: 'text-teal-400',
        bullet: 'bg-teal-400',
        items: [
          'Sole developer of a daily Python pipeline that discovers job postings from multiple job sites and Wayback Machine archives, then deduplicates, validates and loads 2,300+ postings into a SQLite relational database.',
          'Isolated pipeline stages so one failure does not stop the rest, with run logs, data-quality checks (schema conformance, foreign-key integrity, daily size guard), a locked production runner, and robots.txt compliance and backoff for every scraper.',
        ],
      },
      {
        name: 'LLM Extraction',
        icon: BrainCircuit,
        iconBg: 'bg-cyan-500/15',
        iconText: 'text-cyan-400',
        bullet: 'bg-cyan-400',
        items: [
          'Integrated the Anthropic Claude Batch API with prompt engineering and Pydantic schema-validated structured outputs to extract 25,000+ competency records, cutting cost with batching, prompt caching and per-run cost caps.',
          'Normalized competencies into ~80 skill themes and added NOC 2021 occupation tagging.',
          'Caught an LLM contamination bug where a worked example in my own prompt was echoed into about 30 unrelated outputs; traced the root cause and added an automated contamination check, a prompt-safety lint and a human review queue.',
        ],
      },
      {
        name: 'Dashboard & Quality',
        icon: Shield,
        iconBg: 'bg-indigo-500/15',
        iconText: 'text-indigo-400',
        bullet: 'bg-indigo-400',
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
    dotColor: '#f59e0b',
    accentText: 'text-amber-400',
    accentBg: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/20',
    accentGlow: 'rgba(245,158,11,0.18)',
    groups: [
      {
        name: 'SCADA Testing & Leadership',
        icon: Activity,
        iconBg: 'bg-amber-500/15',
        iconText: 'text-amber-400',
        bullet: 'bg-amber-400',
        items: [
          'Appointed Senior Co-op to lead the Point Verification team: directed field commissioning, site scheduling and resource allocation, and owned team deliverables in weekly sprint meetings.',
          'Tested SCADA/HMI alarms, controls and telemetry end to end across 50+ transmission stations, simulating values at field devices or through the gateway web HMI and verifying they reached ADMS and EMS cleanly.',
          'Onboarded and trained new co-ops and new graduates on point verification, safety protocols and protocol troubleshooting.',
        ],
      },
      {
        name: 'RTU & Gateway Programming',
        icon: Zap,
        iconBg: 'bg-orange-500/15',
        iconText: 'text-orange-400',
        bullet: 'bg-orange-400',
        items: [
          'Programmed GE D20 and D25 RTUs with senior engineer support: firmware control logic, I/O point mapping and state-machine interlocking for breakers, transformers and station auxiliary systems.',
          'Set up "best-of" logic on Eaton SMP gateways to select between redundant A and B protection relays from different vendors, so SCADA never lost values.',
          'Executed firmware deployments and dual-system regression tests across live and backup databases.',
        ],
      },
      {
        name: 'Networking & Standards',
        icon: Shield,
        iconBg: 'bg-cyan-500/15',
        iconText: 'text-cyan-400',
        bullet: 'bg-cyan-400',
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
    dotColor: '#6366f1',
    accentText: 'text-indigo-400',
    accentBg: 'bg-indigo-500/10',
    accentBorder: 'border-indigo-500/20',
    accentGlow: 'rgba(99,102,241,0.18)',
    groups: [
      {
        name: 'Data Pipelines',
        icon: Activity,
        iconBg: 'bg-indigo-500/15',
        iconText: 'text-indigo-400',
        bullet: 'bg-indigo-400',
        items: [
          'Built TypeScript and Node.js data pipelines that extracted, cleaned and structured 7,000+ federal IT procurement records.',
          'Served the structured data to front-end dashboards through REST APIs.',
        ],
      },
      {
        name: 'CI/CD',
        icon: Zap,
        iconBg: 'bg-cyan-500/15',
        iconText: 'text-cyan-400',
        bullet: 'bg-cyan-400',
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

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-8% 0px' });

  return (
    <div
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0a0a0a 0%, #0c0800 40%, #080810 100%)' }}
    >
      {/* Top fade */}
      <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />

      {/* Aurora orbs */}
      <div
        className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none aurora-1"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.10) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-[110px] pointer-events-none aurora-2"
        style={{ background: 'radial-gradient(circle, rgba(239,68,68,0.08) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-2/3 left-1/2 w-[350px] h-[350px] rounded-full blur-[90px] pointer-events-none aurora-3"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative z-20 px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-5xl mx-auto">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Briefcase className="w-7 h-7 text-amber-400" />
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-amber-500">
                EXPERIENCE
              </h2>
            </div>
            <div className="h-px w-24 mx-auto rounded-full bg-gradient-to-r from-amber-400 to-orange-400 mb-5" />
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Data engineering, LLM pipelines and power-grid control systems
            </p>
          </motion.div>

          {/* ── Timeline ───────────────────────────────────────────────────── */}
          <div className="relative">

            {/* Full-height connector line */}
            {experiences.length > 1 && (
              <div
                className="absolute left-[7px] sm:left-[7px] top-4 bottom-4 w-px"
                style={{ background: 'linear-gradient(to bottom, rgba(20,184,166,0.5) 0%, rgba(245,158,11,0.5) 50%, rgba(99,102,241,0.5) 100%)' }}
              />
            )}

            <div className="space-y-16">
              {experiences.map((exp, expIndex) => {
                const delay = expIndex * 0.15;
                return (
                  <TimelineEntry
                    key={exp.id}
                    exp={exp}
                    isInView={isInView}
                    delay={delay}
                  />
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />
    </div>
  );
}

// ─── Timeline Entry ────────────────────────────────────────────────────────────

function TimelineEntry({
  exp,
  isInView,
  delay,
}: {
  exp: typeof experiences[0];
  isInView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.215, 0.61, 0.355, 1] }}
      className="flex gap-6 sm:gap-8"
    >
      {/* ── Left: timeline dot ── */}
      <div className="flex flex-col items-center flex-shrink-0 pt-1">
        {/* Node */}
        <div className="relative flex-shrink-0">
          {/* Outer glow pulse */}
          {exp.current && (
            <motion.div
              className="absolute inset-[-4px] rounded-full"
              style={{ background: exp.dotColor, opacity: 0.3 }}
              animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <div
            className="w-4 h-4 rounded-full border-2 border-black relative z-10"
            style={{ background: exp.dotColor, boxShadow: `0 0 16px ${exp.dotColor}` }}
          />
        </div>

      </div>

      {/* ── Right: card ── */}
      <div className="flex-1 pb-2">

        {/* Company header */}
        <div
          className={`relative rounded-2xl border ${exp.accentBorder} backdrop-blur-xl p-6 sm:p-7 mb-5 group overflow-hidden`}
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.018) 100%)' }}
        >
          {/* Hover glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-2xl"
            style={{ background: `radial-gradient(ellipse at top left, ${exp.accentGlow} 0%, transparent 60%)` }}
          />

          <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            {/* Left */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-8 h-8 rounded-lg ${exp.accentBg} flex items-center justify-center flex-shrink-0`}>
                  <Building2 className={`w-4 h-4 ${exp.accentText}`} />
                </div>
                <span className={`text-sm font-semibold tracking-widest uppercase ${exp.accentText}`}>
                  {exp.company}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-3">
                {exp.role}
              </h3>

              <div className="flex flex-wrap gap-2">
                <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full">
                  <Calendar className={`w-3 h-3 ${exp.accentText}`} />
                  {exp.period}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full">
                  <MapPin className={`w-3 h-3 ${exp.accentText}`} />
                  {exp.location}
                </span>
                <span className={`text-xs font-medium px-3 py-1.5 rounded-full ${exp.accentBg} ${exp.accentText} border ${exp.accentBorder}`}>
                  {exp.type} · {exp.duration}
                </span>
                {exp.current && (
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Current
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Achievement groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {exp.groups.map((group) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: delay + 0.2 }}
                whileHover={{ scale: 1.015, transition: { duration: 0.18 } }}
                className="relative group rounded-xl border border-white/8 backdrop-blur-xl p-5 overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.025)' }}
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className={`w-8 h-8 rounded-lg ${group.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${group.iconText}`} />
                  </div>
                  <span className="text-sm font-semibold text-white/90">{group.name}</span>
                </div>
                <ul className="space-y-2.5">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex gap-2.5 text-gray-400 text-xs leading-relaxed">
                      <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${group.bullet}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Stack — code-style tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: delay + 0.4 }}
          className="flex flex-wrap gap-2 items-center"
        >
          <span className="text-gray-600 font-mono text-xs mr-1 select-none">// stack</span>
          {exp.stack.map((tag) => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.04, y: -1 }}
              className="font-mono text-xs px-2.5 py-1 rounded-md border border-gray-700/80 bg-gray-900/80 text-gray-400 hover:text-gray-200 hover:border-gray-600 transition-colors duration-150 cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

      </div>
    </motion.div>
  );
}
