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
import { ProcessLine } from '../components/ui';

// Swiper (tech logos) and the GitHub feed load as separate chunks. Placeholders
// reserve roughly the final height so the page doesn't jump when they arrive.
const TechWheel = lazy(() => import('../components/TechWheel'));
const GitHubFeed = lazy(() => import('../components/GitHubFeed'));

export default function Portfolio() {
  return (
    <div className="min-h-screen text-ink">
      <Header />
      <section id="home"><Hero /></section>
      <ProcessLine>
        {/* Gap between the source marker and stage 01 */}
        <div className="h-16 sm:h-20" />
        <section id="experience"><Experience /></section>
        <section id="projects"><ProjectsAndDetails /></section>
        <section id="skills">
          <Skills>
            <Suspense fallback={<div className="mt-16 h-40" />}><TechWheel /></Suspense>
          </Skills>
        </section>
        <section id="certifications"><Certifications /></section>
        <section id="blog"><BlogTeaser /></section>
        <section id="activity">
          <Suspense fallback={null}><GitHubFeed /></Suspense>
        </section>
        <section id="contact"><Contact /></section>
      </ProcessLine>
      <section id="footer"><Footer /></section>
    </div>
  );
}
