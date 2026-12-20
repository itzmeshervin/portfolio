import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from '@/components/site/Navbar';
import Hero from '@/components/site/Hero';
import About from '@/components/site/About';
import Experience from '@/components/site/Experience';
import Skills from '@/components/site/Skills';
import Projects from '@/components/site/Projects';
import Contact from '@/components/site/Contact';
import Footer from '@/components/site/Footer';

const Index: React.FC = () => {
  const { pathname } = useLocation();

  // Old page URLs (/about, /projects, /contact) now scroll to their section
  useEffect(() => {
    const id = pathname.replace(/^\/+|\/+$/g, '');
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default Index;
