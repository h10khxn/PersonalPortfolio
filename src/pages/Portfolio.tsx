import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import TechWheel from '../components/TechWheel';
import Header from '../components/Header';
import Certifications from '../components/Certifications';
import Footer from '../components/Footer';
import Experience from '../components/Experience';
import ProjectsAndDetails from '../components/ProjectsAndDetails';
import GitHubFeed from '../components/GitHubFeed';
import BlogTeaser from '../components/BlogTeaser';

export default function Portfolio() {
  return (
    <div className="min-h-screen text-white">
      <Header />
      <section id="home" className="pt-0"><Hero /></section>
      <section id="skills" className="surface-alt"><Skills /></section>
      <section id="technologies" className="surface-base"><TechWheel /></section>
      <section id="experience" className="surface-alt"><Experience /></section>
      <section id="projects" className="surface-base"><ProjectsAndDetails /></section>
      <section id="activity" className="surface-alt"><GitHubFeed /></section>
      <section id="blog" className="surface-base"><BlogTeaser /></section>
      <section id="certifications" className="surface-alt"><Certifications /></section>
      <section id="contact" className="surface-base"><Contact /></section>
      <section id="footer"><Footer /></section>
    </div>
  );
}
