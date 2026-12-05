import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Github, Linkedin, Mail, Repeat, Download, ArrowRight } from "lucide-react";
import { Container } from "./ui";

const COMMAND = "npm install hamdan-khan";

const links = [
  { href: "https://github.com/h10khxn", label: "GitHub", icon: Github, external: true },
  { href: "https://www.linkedin.com/in/hamdankhan1704", label: "LinkedIn", icon: Linkedin, external: true },
  { href: "mailto:hamdan.khan@ontariotechu.net", label: "Email", icon: Mail, external: false },
];

/** Small terminal that types an install command, then reports success. */
function Terminal() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (phase === 0) {
      let index = 0;
      const typing = setInterval(() => {
        index++;
        setText(COMMAND.substring(0, index));
        if (index >= COMMAND.length) {
          clearInterval(typing);
          setTimeout(() => setPhase(1), 400);
        }
      }, 50);
      return () => clearInterval(typing);
    }
    if (phase === 1 || phase === 2) {
      const t = setTimeout(() => setPhase(phase + 1), 800);
      return () => clearTimeout(t);
    }
  }, [phase, run]);

  const replay = () => {
    setText("");
    setPhase(0);
    setRun((r) => r + 1);
  };

  return (
    <div className="w-full max-w-md rounded-xl border border-white/10 bg-zinc-900/60 font-mono text-[13px] shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
        <span className="text-[11px] text-zinc-500">terminal</span>
        <button
          onClick={replay}
          className="rounded p-1 text-zinc-500 transition-colors hover:text-teal-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          aria-label="Replay terminal animation"
        >
          <Repeat className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="space-y-1 px-4 py-4 text-zinc-300" aria-live="polite">
        <div>
          <span className="text-zinc-500">$ </span>
          {text}
          {phase === 0 && <span className="animate-pulse text-teal-400">▍</span>}
        </div>
        {phase >= 1 && <div className="text-zinc-500">resolving packages…</div>}
        {phase >= 2 && <div className="text-zinc-500">added data-pipelines, llm-extraction, scada-testing</div>}
        {phase >= 3 && <div className="text-teal-400">✔ installed hamdan-khan</div>}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="relative flex min-h-[88vh] items-center bg-[#0a0a0b] pt-16">
      <Container className="w-full py-16 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-teal-400">
              Software Engineering · Ontario Tech · Class of 2028
            </p>
            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Hamdan Khan
            </h1>
            <p className="mt-4 text-xl text-zinc-300 sm:text-2xl">
              Jr. Data Analyst at Ontario Tech University
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              I build Python data pipelines that use LLMs to turn messy text into structured,
              validated data. Before that, I tested SCADA alarms, controls and telemetry across
              50+ transmission stations at Hydro One.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ScrollLink
                to="projects"
                href="#projects"
                smooth
                duration={500}
                offset={-64}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-teal-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                View projects
                <ArrowRight className="h-4 w-4" />
              </ScrollLink>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <div className="ml-1 flex items-center gap-1">
                {links.map(({ href, label, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={label}
                    className="rounded-lg p-2.5 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-start lg:justify-end"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          >
            <Terminal />
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
