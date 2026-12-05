import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Portfolio from './pages/Portfolio';

// Blog pages are split into their own chunks so the home page doesn't ship them.
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

export default function App() {
  return (
    // reducedMotion="user": skip movement for visitors who turn motion off in their OS
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<div className="min-h-screen bg-[#0a0a0b]" />}>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/project/:id" element={<Portfolio />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </Suspense>
    </MotionConfig>
  );
}
