import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { Stage } from './ui';

const EMAIL = 'hamdan.khan@ontariotechu.net';

const socials = [
  { icon: Github, title: 'GitHub', desc: 'github.com/h10khxn', href: 'https://github.com/h10khxn' },
  { icon: Linkedin, title: 'LinkedIn', desc: 'in/hamdankhan1704', href: 'https://www.linkedin.com/in/hamdankhan1704' },
  { icon: Mail, title: 'Email', desc: EMAIL, href: `mailto:${EMAIL}` },
];

export default function Contact() {
  return (
    <Stage
      index="07"
      name="Serve"
      title="Get in touch"
      description="Open to new projects, co-op opportunities, and interesting conversations. I usually reply within 24 hours."
    >
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <a
            href={`mailto:${EMAIL}`}
            className="font-expanded text-[1.6rem] font-bold leading-tight tracking-[-0.02em] text-process underline decoration-2 underline-offset-[6px] transition-colors hover:text-process-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-process sm:text-[2.4rem]"
          >
            {/* Wrap only after the @, never mid-word */}
            {EMAIL.split('@')[0]}@<wbr />
            {EMAIL.split('@')[1]}
          </a>
          <p className="mt-4 text-[15px] text-steel">Email is the fastest way to reach me.</p>
        </div>

        <ul className="divide-y divide-ink/15 border-y-2 border-ink">
          {socials.map(({ icon: Icon, title, desc, href }) => (
            <li key={title}>
              <a
                href={href}
                {...(href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                className="group flex items-center gap-4 px-1 py-4 transition-colors hover:bg-plate focus:outline-none focus-visible:bg-plate sm:px-3"
              >
                <Icon className="h-5 w-5 flex-shrink-0 text-steel group-hover:text-process" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{title}</span>
                  <span className="block truncate font-condensed text-[14px] text-steel">{desc}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-steel transition-colors group-hover:text-process" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}
