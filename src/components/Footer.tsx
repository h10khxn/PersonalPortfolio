import { Link } from 'react-router-dom';
import { Container } from './ui';

const links = [
  { label: 'GitHub', href: 'https://github.com/h10khxn' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hamdankhan1704' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0a0a0b] py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Hamdan Khan</p>
        <nav className="flex items-center gap-6" aria-label="Footer">
          {links.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              {label}
            </a>
          ))}
          <Link to="/blog" className="transition-colors hover:text-white">Blog</Link>
          <a href="/resume.pdf" className="transition-colors hover:text-white">Résumé</a>
        </nav>
      </Container>
    </footer>
  );
}
