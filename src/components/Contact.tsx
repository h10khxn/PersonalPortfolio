import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { SectionBody, SectionHeader, Reveal, cardClass } from './ui';

const EMAIL = 'hamdan.khan@ontariotechu.net';

const socials = [
  { icon: Github, title: 'GitHub', desc: 'github.com/h10khxn', href: 'https://github.com/h10khxn' },
  { icon: Linkedin, title: 'LinkedIn', desc: 'in/hamdankhan1704', href: 'https://www.linkedin.com/in/hamdankhan1704' },
  { icon: Mail, title: 'Email', desc: EMAIL, href: `mailto:${EMAIL}` },
];

export default function Contact() {
  return (
    <SectionBody>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title="Get in touch"
            description="Open to new projects, co-op opportunities, and interesting conversations. I usually reply within 24 hours."
          />
          <Reveal>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-teal-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <Mail className="h-4 w-4" />
              Email me
            </a>
          </Reveal>
        </div>

        <Reveal className={`${cardClass} divide-y divide-white/[0.06]`}>
          {socials.map(({ icon: Icon, title, desc, href }) => (
            <a
              key={title}
              href={href}
              {...(href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:bg-white/[0.05]"
            >
              <Icon className="h-5 w-5 flex-shrink-0 text-zinc-400" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-white">{title}</span>
                <span className="block truncate text-xs text-zinc-500">{desc}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-zinc-600 transition-colors group-hover:text-teal-400" />
            </a>
          ))}
        </Reveal>
      </div>
    </SectionBody>
  );
}
