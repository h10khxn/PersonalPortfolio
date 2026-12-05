import { lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import Header from '../components/Header';
import Certifications from '../components/Certifications';
import Footer from '../components/Footer';
import Experience from '../components/Experience';
import ProjectsAndDetails from '../components/ProjectsAndDetails';
import BlogTeaser from '../components/BlogTeaser';

// Swiper (tech logos) and the GitHub feed load as separate chunks. Placeholders
// reserve roughly the final height so the page doesn't jump when they arrive.
const TechWheel = lazy(() => import('../components/TechWheel'));
const GitHubFeed = lazy(() => import('../components/GitHubFeed'));

export default function Portfolio() {
  return (
    <div className="min-h-screen text-white">
      <Header />
      <section id="home"><Hero /></section>
      <section id="experience" className="surface-alt"><Experience /></section>
      <section id="projects" className="surface-base"><ProjectsAndDetails /></section>
      <section id="skills" className="surface-alt">
        <Skills />
        <Suspense fallback={<div className="h-56 sm:h-60" />}><TechWheel /></Suspense>
      </section>
      <section id="certifications" className="surface-base"><Certifications /></section>
      <section id="blog" className="surface-alt"><BlogTeaser /></section>
      <section id="activity" className="surface-base">
        <Suspense fallback={null}><GitHubFeed /></Suspense>
      </section>
      <section id="contact" className="surface-alt"><Contact /></section>
      <section id="footer"><Footer /></section>
    </div>
  );
}
