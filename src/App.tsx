import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Portfolio from './pages/Portfolio';

// Blog pages are split into their own chunks so the home page doesn't ship them.
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/project/:id" element={<Portfolio />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </Suspense>
  );
}
