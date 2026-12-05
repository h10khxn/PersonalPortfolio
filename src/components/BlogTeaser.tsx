import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { posts } from '../data/posts';
import { SectionBody, SectionHeader, Reveal, cardClass } from './ui';

export default function BlogTeaser() {
  const recent = posts.slice(0, 3);

  return (
    <SectionBody>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Writing"
          title="Recent posts"
          description="Notes on systems, software, and things I'm building or researching."
        />
        <Link
          to="/blog"
          className="mb-10 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-teal-400 focus:outline-none focus-visible:underline sm:mb-12"
        >
          All posts
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {recent.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.04}>
            <Link
              to={`/blog/${post.slug}`}
              className={`group flex h-full flex-col ${cardClass} p-6 transition-colors duration-200 hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400`}
            >
              <p className="text-xs text-zinc-500">
                {new Date(post.date).toLocaleDateString('en-CA', { month: 'short', year: 'numeric', timeZone: 'UTC' })}
                {' · '}
                {post.readTime} min read
              </p>
              <h3 className="mt-3 font-semibold leading-snug text-white transition-colors group-hover:text-teal-400">
                {post.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
              <p className="mt-5 text-xs text-zinc-500">{post.tags.slice(0, 3).join(' · ')}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </SectionBody>
  );
}
