import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Preloader from './components/Preloader';
import InteractiveGrid from './components/InteractiveGrid';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Skills from './pages/Skills';
import Testimonials from './pages/Testimonials';
import SectionDivider from './components/SectionDivider';

import { motion } from 'framer-motion';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-dark text-slate-300 font-sans selection:bg-accent selection:text-black scroll-smooth overflow-x-hidden">
      <Preloader />
      <InteractiveGrid />
      <ScrollToTop />
      <Header />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex-grow"
      >
        <div id="home" className="bg-dark"><Home /></div>
        <SectionDivider type="slope" color="#1e1e22" />

        <div id="about" className="bg-secondary"><About /></div>
        <SectionDivider type="wave" color="#1e1e22" flip={true} />

        <div id="skills" className="bg-dark"><Skills /></div>
        <SectionDivider type="curve" color="#1e1e22" />

        <div id="services" className="bg-secondary"><Services /></div>
        <SectionDivider type="wave" color="#1e1e22" flip={true} />

        <div id="projects" className="bg-dark"><Projects /></div>
        <SectionDivider type="slope" color="#1e1e22" />

        <div id="testimonials" className="bg-secondary"><Testimonials /></div>
        <SectionDivider type="curve" color="#1e1e22" flip={true} />

        <div id="contact" className="bg-dark"><Contact /></div>
      </motion.main>

      <Footer />
    </div>
  );
}

export default App;
