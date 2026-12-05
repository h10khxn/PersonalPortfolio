import { useState } from 'react';
import { Link } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';

// In page order. Items with `href` are separate routes; the rest scroll.
const navItems: { name: string; target: string; href?: string }[] = [
  { name: 'Experience', target: 'experience' },
  { name: 'Projects', target: 'projects' },
  { name: 'Skills', target: 'skills' },
  { name: 'Certifications', target: 'certifications' },
  { name: 'Blog', target: 'blog', href: '/blog' },
  { name: 'Contact', target: 'contact' },
];

const linkBase =
  'text-sm transition-colors duration-150 focus:outline-none focus-visible:text-white focus-visible:underline underline-offset-4';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const { scrollY } = useScroll();

  // Hide on scroll down, show on scroll up.
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 150 && !isOpen);
  });

  const close = () => setIsOpen(false);

  const renderLink = (item: (typeof navItems)[number], mobile = false) => {
    const cls = mobile
      ? `${linkBase} block rounded-lg px-3 py-2.5 text-base text-zinc-300 hover:bg-white/5 hover:text-white`
      : `${linkBase} cursor-pointer ${active === item.target ? 'text-white' : 'text-zinc-400 hover:text-white'}`;
    return item.href ? (
      <RouterLink key={item.name} to={item.href} className={cls} onClick={close}>
        {item.name}
      </RouterLink>
    ) : (
      <Link
        key={item.name}
        to={item.target}
        href={`#${item.target}`}
        spy
        smooth
        duration={500}
        offset={-64}
        className={cls}
        onSetActive={() => setActive(item.target)}
        onSetInactive={() => setActive((a) => (a === item.target ? '' : a))}
        onClick={close}
      >
        {item.name}
      </Link>
    );
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0b]/85 backdrop-blur-md"
      initial={false}
      animate={{ y: hidden ? -72 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          to="home"
          href="#home"
          smooth
          duration={500}
          className="cursor-pointer text-base font-semibold tracking-tight text-white focus:outline-none focus-visible:underline underline-offset-4"
          onClick={close}
        >
          Hamdan Khan
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {navItems.map((item) => renderLink(item))}
        </nav>

        <button
          onClick={() => setIsOpen((o) => !o)}
          className="rounded-lg p-2 text-zinc-300 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="border-t border-white/[0.06] bg-[#0a0a0b] px-5 pb-4 pt-2 md:hidden"
            aria-label="Main"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
          >
            {navItems.map((item) => renderLink(item, true))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
