import { Link } from 'react-router-dom';
import { posts } from '../data/posts';
import { Stage } from './ui';

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function BlogTeaser() {
  const recent = posts.slice(0, 3);

  return (
    <Stage
      index="05"
      name="Load"
      log={`${posts.length} posts published`}
      title="Recent posts"
      description="Notes on systems, software, and things I'm building or researching."
      aside={
        <Link
          to="/blog"
          className="text-[15px] font-semibold text-process underline decoration-2 underline-offset-4 hover:text-process-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-process"
        >
          Read all posts
        </Link>
      }
    >
      <ul className="divide-y divide-ink/15 border-y-2 border-ink">
        {recent.map((post) => (
          <li key={post.slug}>
            <Link
              to={`/blog/${post.slug}`}
              className="group grid gap-x-10 gap-y-2 px-1 py-6 transition-colors hover:bg-plate focus:outline-none focus-visible:bg-plate sm:px-4 md:grid-cols-[9rem_1fr]"
            >
              <p className="font-condensed text-[14px] text-steel md:pt-1">
                {formatDate(post.date)}
                <span className="block">{post.readTime} min read</span>
              </p>
              <div className="max-w-2xl">
                <h3 className="font-expanded text-xl font-bold leading-snug tracking-[-0.01em] text-ink group-hover:text-process">
                  {post.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel">{post.excerpt}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Stage>
  );
}
