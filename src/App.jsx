import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Github, Linkedin, Mail, Code2, Database, Cpu, Globe, Terminal, Layout, CheckCircle, ChevronDown, Award } from 'lucide-react';

// Utility component for smooth scrolling
const useScrollTo = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return scrollToSection;
};

// --- App Components ---

const Navbar = ({ scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section for highlighting
      const sections = navItems.map(item => document.getElementById(item.id));
      const currentScrollPos = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && currentScrollPos >= section.offsetTop) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-lg border-b border-slate-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-slate-100 cursor-pointer" onClick={() => handleNavClick('home')}>
              <span className="text-indigo-500">S</span>habaz.
            </h1>
          </div>
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-medium transition-colors relative group ${activeSection === item.id ? 'text-indigo-400' : 'text-slate-300 hover:text-indigo-300'}`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-indigo-500 transition-all duration-300 ${activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-slate-800">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${activeSection === item.id ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

const Hero = ({ scrollToSection }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-16">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-indigo-400 uppercase bg-indigo-400/10 rounded-full border border-indigo-400/30">
          Aspirant
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold text-slate-100 tracking-tight mb-6">
          Aspiring AI & ML <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Engineer.
          </span>
        </h1>
        <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          I'm Shabaz, a Data Engineer passionate about bridging the gap between big data infrastructure and Artificial Intelligence.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg shadow-indigo-600/25"
          >
            View Projects
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 rounded-full bg-slate-800 text-slate-200 font-medium hover:bg-slate-700 transition-all border border-slate-700"
          >
            Contact Me
          </button>
        </div>

        <div className="mt-20 animate-bounce text-slate-500">
          <ChevronDown size={24} className="mx-auto" />
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-100 mb-12 flex items-center">
          <span className="w-12 h-1 bg-indigo-500 mr-4 rounded-full"></span>
          About Me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-slate-400">
            <p>
              Hello! My name is **Shabaz** and I am deeply passionate about the world of AI and Machine Learning. 
              With a strong foundation in Data Engineering, I am now focused on leveraging big data to build intelligent systems and drive actionable insights.
            </p>
            <p>
              My journey involves expanding my horizons from handling massive datasets using tools like Hadoop and Spark, into predictive modeling and deep learning architectures.
              I love exploring how data can drive decision-making and automation in real-world scenarios.
            </p>
            <p>
              When I'm not coding or exploring models, I enjoy playing and watching football, and travelling to explore new places and cultures.
            </p>
          </div>

          {/* Profile Card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-slate-800 rounded-lg p-8 border border-slate-700">
               <div className="aspect-w-16 aspect-h-9 bg-slate-900 rounded-md mb-6 overflow-hidden flex items-center justify-center h-64">
                  <Award size={64} className="text-slate-700" />
               </div>
               <div className="flex justify-between items-center">
                 <div>
                   <h3 className="text-2xl font-semibold text-white">Shabaz Ayyagarlapalli</h3>
                   <p className="text-indigo-400">AI & ML Aspirant</p>
                 </div>
                 <div className="flex space-x-3">
                   {/* Contact links embedded here for quick access */}
                   <a href="https://github.com/Shabaz1406" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors" aria-label="GitHub Profile"><Github size={24} /></a>
                   <a href="https://www.linkedin.com/in/shabaz-ayyagarlapalli" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors" aria-label="LinkedIn Profile"><Linkedin size={24} /></a>
                   <a href="https://x.com/Shabaz1406" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors" aria-label="X (Twitter) Profile"><img src="https://placehold.co/24x24/1DA1F2/ffffff/svg?text=X" alt="X" className="w-6 h-6" /></a>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: 'Python', icon: <Code2 size={20} />, category: 'Language' },
    { name: 'Apache Spark', icon: <Cpu size={20} />, category: 'Processing' },
    { name: 'AWS', icon: <Globe size={20} />, category: 'Cloud' },
    { name: 'PySpark', icon: <Terminal size={20} />, category: 'Big Data' },
    { name: 'Hadoop', icon: <Database size={20} />, category: 'Big Data' },
    { name: 'HDFS', icon: <Database size={20} />, category: 'Storage' },
    { name: 'Scala', icon: <Code2 size={20} />, category: 'Language' },
    { name: 'SQL', icon: <Layout size={20} />, category: 'Database' },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-100 mb-12 flex items-center">
          <span className="w-12 h-1 bg-indigo-500 mr-4 rounded-full"></span>
          Technical Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-indigo-500/50 transition-all hover:shadow-lg hover:shadow-indigo-500/10 group"
            >
              <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4 text-indigo-400 group-hover:scale-110 transition-transform">
                {skill.icon}
              </div>
              <h3 className="text-lg font-medium text-slate-200 mb-1">{skill.name}</h3>
              <p className="text-xs text-slate-500 uppercase tracking-wide">{skill.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-slate-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-100 mb-12 flex items-center">
          <span className="w-12 h-1 bg-indigo-500 mr-4 rounded-full"></span>
          Featured Projects
        </h2>

        <div className="flex flex-col items-center justify-center py-24 px-4 text-center rounded-2xl bg-slate-800/50 border border-slate-700 border-dashed">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/10">
            <Code2 size={40} className="text-indigo-400" />
          </div>
          <h3 className="text-2xl font-bold text-slate-100 mb-3">Projects Coming Soon</h3>
          <p className="text-slate-400 max-w-md mx-auto text-lg">
            I'm currently working on some exciting Data Engineering and AI/ML pipelines and projects. Check back later to see what I've been building!
          </p>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const contactLinks = [
    { name: 'Gmail', icon: <Mail size={32} />, href: 'mailto:mahaboobshabaz@gmail.com', color: 'hover:text-red-500' },
    { name: 'LinkedIn', icon: <Linkedin size={32} />, href: 'https://www.linkedin.com/in/shabaz-ayyagarlapalli', color: 'hover:text-blue-500' },
    { name: 'X', icon: <img src="https://placehold.co/32x32/1DA1F2/ffffff/svg?text=X" alt="X" className="w-8 h-8" />, href: 'https://x.com/Shabaz1406', color: 'hover:text-slate-200' },
    { name: 'GitHub', icon: <Github size={32} />, href: 'https://github.com/Shabaz1406', color: 'hover:text-purple-400' },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-slate-100 mb-4">Get In Touch</h2>
        <p className="text-slate-400 mb-12 text-lg">
          I am eager to connect and discuss opportunities in Data Engineering and AI/ML.
        </p>

        <div className="flex justify-center items-center space-x-8">
          {contactLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-slate-400 ${link.color} transition-colors duration-300 transform hover:scale-110`}
              aria-label={`Connect on ${link.name}`}
            >
              {link.icon}
            </a>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-slate-700/50">
           <p className="text-sm text-slate-500">
             &copy; {new Date().getFullYear()} Shabaz. Built with React and Tailwind CSS.
           </p>
        </div>
      </div>
    </section>
  );
};


// --- Main App Component ---

const App = () => {
  const scrollToSection = useScrollTo();

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 antialiased">
      <style>{`
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .min-h-screen { min-height: 100vh; }
      `}</style>
      <Navbar scrollToSection={scrollToSection} />
      <main>
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
};

export default App;
