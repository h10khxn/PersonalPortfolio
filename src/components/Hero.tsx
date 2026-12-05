import { Fragment, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Github, Linkedin, Mail, RotateCcw, Download } from "lucide-react";
import { Container, buttonPrimary, buttonSecondary } from "./ui";

const COMMAND = "extract bio.txt --schema Person";

const links = [
  { href: "https://github.com/h10khxn", label: "GitHub", icon: Github, external: true },
  { href: "https://www.linkedin.com/in/hamdankhan1704", label: "LinkedIn", icon: Linkedin, external: true },
  { href: "mailto:hamdan.khan@ontariotechu.net", label: "Email", icon: Mail, external: false },
];

/*
 * The raw bio, split into plain text and the spans each field is pulled from.
 * Field n is extracted at phase n + 1; the final phase prints the validation.
 */
const RAW: (string | { field: string; text: string })[] = [
  { field: "name", text: "hamdan khan" },
  ", software eng student at ",
  { field: "school", text: "ontario tech (class of 2028)" },
  ". currently a ",
  { field: "role", text: "jr data analyst" },
  " at the university, building ",
  { field: "builds", text: "python data pipelines with llm extraction" },
  ". before that: ",
  { field: "previously", text: "scada testing at hydro one" },
  ", 50+ transmission stations.",
];

const FIELDS: { key: string; value: string }[] = [
  { key: "name", value: '"Hamdan Khan"' },
  { key: "school", value: '"Ontario Tech University, 2028"' },
  { key: "role", value: '"Jr. Data Analyst"' },
  { key: "builds", value: '["data pipelines", "LLM extraction"]' },
  { key: "previously", value: '"SCADA testing, Hydro One"' },
];

const DONE = FIELDS.length + 1;

/** Raw bio on top, terminal underneath; both driven by the same phase. */
function Extraction() {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce) return;
    if (phase === 0) {
      let i = 0;
      const typing = setInterval(() => {
        i++;
        setTyped(COMMAND.slice(0, i));
        if (i >= COMMAND.length) {
          clearInterval(typing);
          setTimeout(() => setPhase(1), 350);
        }
      }, 38);
      return () => clearInterval(typing);
    }
    if (phase < DONE) {
      const t = setTimeout(() => setPhase(phase + 1), 520);
      return () => clearTimeout(t);
    }
  }, [phase, run, reduce]);

  // Visitors who prefer reduced motion see the finished state straight away.
  const shown = reduce ? DONE : phase;
  const command = reduce ? COMMAND : typed;
  const fieldIndex = (field: string) => FIELDS.findIndex((f) => f.key === field);

  const replay = () => {
    setTyped("");
    setPhase(0);
    setRun((r) => r + 1);
  };

  return (
    <figure
      className="w-full max-w-[34rem] overflow-hidden rounded-[3px] border border-ink/20 bg-plate shadow-[0_1px_0_rgba(25,32,36,0.08)]"
      aria-label="Animation: a short bio is parsed into a structured record with five fields."
    >
      {/* Source document */}
      <div aria-hidden="true" className="border-b border-ink/15 px-5 pb-5 pt-4">
        <p className="mb-2 font-condensed text-[13px] text-steel-light">bio.txt</p>
        <p className="text-[15px] leading-[1.75] text-steel">
          {RAW.map((part, i) =>
            typeof part === "string" ? (
              <Fragment key={i}>{part}</Fragment>
            ) : (
              <span
                key={i}
                className={`relative transition-colors duration-300 ${
                  shown > fieldIndex(part.field)
                    ? "bg-process/10 text-ink underline decoration-process decoration-2 underline-offset-[5px]"
                    : ""
                }`}
              >
                {part.text}
              </span>
            )
          )}
        </p>
      </div>

      {/* Terminal */}
      <div aria-hidden="true" className="bg-ink font-mono text-[12.5px] leading-[1.7] text-plate/90">
        <div className="flex items-center justify-between border-b border-plate/10 px-4 py-2">
          <span className="font-sans font-condensed text-[13px] text-plate/50">terminal</span>
          <button
            onClick={replay}
            tabIndex={-1}
            className="rounded p-1 text-plate/50 transition-colors hover:text-plate"
            aria-label="Replay"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="min-h-[13.5rem] px-4 py-3">
          <div>
            <span className="text-plate/40">$ </span>
            {command}
            {shown === 0 && <span className="animate-pulse text-[#8fb4ea]">▍</span>}
          </div>
          {shown >= 1 && (
            <>
              <div className="text-plate/40">{"{"}</div>
              {FIELDS.slice(0, Math.min(shown, FIELDS.length)).map((f, i, arr) => (
                <div key={f.key} className="pl-4">
                  <span className="text-[#8fb4ea]">"{f.key}"</span>
                  <span className="text-plate/40">: </span>
                  {f.value}
                  {i < arr.length - 1 && <span className="text-plate/40">,</span>}
                </div>
              ))}
              {shown >= DONE && <div className="text-plate/40">{"}"}</div>}
            </>
          )}
          {shown >= DONE && <div className="mt-1 text-[#a9d58b]">✓ 1 record passed schema Person</div>}
        </div>
      </div>
      {/* Keyboard users get a real button outside the hidden animation */}
      <button
        onClick={replay}
        className="sr-only focus:not-sr-only focus:block focus:w-full focus:bg-plate focus:px-4 focus:py-2 focus:text-left focus:text-sm focus:text-process"
      >
        Replay the extraction
      </button>
    </figure>
  );
}

export default function Hero() {
  return (
    <div className="relative pt-16">
      <Container className="relative">
        <div className="grid items-center gap-14 pb-10 pt-16 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="font-condensed text-[15px] text-steel">
              Software engineering student at Ontario Tech, class of 2028
            </p>
            <h1 className="mt-4 font-expanded text-[3.4rem] font-extrabold leading-[0.88] tracking-[-0.03em] text-ink sm:text-[5.5rem]">
              Hamdan
              <br />
              Khan
            </h1>
            <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-steel">
              <span className="font-semibold text-ink">Jr. Data Analyst at Ontario Tech University.</span>{" "}
              I build Python data pipelines that use LLMs to turn messy text into structured,
              validated data. Before that, I tested SCADA alarms, controls and telemetry across
              50+ transmission stations at Hydro One.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ScrollLink to="projects" href="#projects" smooth duration={500} offset={-64} className={`${buttonPrimary} cursor-pointer`}>
                View projects
              </ScrollLink>
              <a href="/resume.pdf" download className={buttonSecondary}>
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <div className="ml-1 flex items-center">
                {links.map(({ href, label, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={label}
                    className="rounded-[3px] p-2.5 text-steel transition-colors hover:bg-plate hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-process"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex lg:justify-end">
            <Extraction />
          </div>
        </div>

        {/* Start of the process line: the source feeding stage 01 */}
        <div aria-hidden="true" className="relative h-20 sm:h-24">
          <span className="absolute left-0 top-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-ink bg-panel" />
          <span className="absolute bottom-0 left-0 top-3 w-[2px] -translate-x-1/2 bg-ink/15" />
        </div>
      </Container>
    </div>
  );
}
