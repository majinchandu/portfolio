import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaDownload } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    floating: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="hero" className="hero">
      <motion.div 
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="hero-content">
          <motion.div className="hero-greeting" variants={itemVariants}>
            <span className="greeting-text">Hello, I'm</span>
          </motion.div>
          
          <motion.h1 className="hero-name" variants={itemVariants}>
            <span className="name-first">Chanderveer</span>
            <span className="name-middle">Singh</span>
            <span className="name-last">Chauhan</span>
          </motion.h1>
          
          <motion.div className="hero-title" variants={itemVariants}>
            <span className="title-main">Software Engineer I</span>
            <span className="title-company">@ Shorthills AI</span>
          </motion.div>
          
          <motion.p className="hero-description" variants={itemVariants}>
            Passionate Full-Stack Developer specializing in AI-driven solutions, 
            modern web technologies, and scalable system architecture. 
            Building the future with React, Django, and cutting-edge AI technologies.
          </motion.p>
          
          <motion.div className="hero-contact-info" variants={itemVariants}>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <span>+91 7838569610</span>
            </div>
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <span>chanderveersinghchauhan08@gmail.com</span>
            </div>
          </motion.div>
          
          <motion.div className="hero-actions" variants={itemVariants}>
            <motion.button 
              className="btn-primary"
              onClick={() => scrollToSection('projects')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.button>
            
            <motion.button 
              className="btn-secondary"
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
            
            <motion.a 
              href="/resume_chanderveer_chauhan.pdf"
              download
              className="btn-download"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaDownload />
              Resume
            </motion.a>
          </motion.div>
          
          <motion.div className="hero-social" variants={itemVariants}>
            <motion.a 
              href="https://github.com/majinchandu" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaGithub />
            </motion.a>
            
            <motion.a 
              href="https://www.linkedin.com/in/chanderveer-singh-chauhan-a48889245/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin />
            </motion.a>
          </motion.div>
        </div>
        
        <div className="hero-visual">
          <motion.div 
            className="floating-element element-1"
            variants={floatingVariants}
            animate="floating"
          >
            <div className="space-element rocket">🚀</div>
          </motion.div>
          
          <motion.div 
            className="floating-element element-2"
            variants={floatingVariants}
            animate="floating"
            transition={{ delay: 1 }}
          >
            <div className="space-element planet">🪐</div>
          </motion.div>
          
          <motion.div 
            className="floating-element element-3"
            variants={floatingVariants}
            animate="floating"
            transition={{ delay: 2 }}
          >
            <div className="space-element satellite">🛸</div>
          </motion.div>
          
          <motion.div 
            className="floating-element element-4"
            variants={floatingVariants}
            animate="floating"
            transition={{ delay: 0.5 }}
          >
            <div className="space-element star">⭐</div>
          </motion.div>
          
          <motion.div 
            className="code-snippet"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <div className="code-header">
              <div className="code-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <span className="code-title">portfolio.js</span>
            </div>
            <div className="code-content">
              <div className="code-line">
                <span className="code-keyword">const</span> 
                <span className="code-variable"> developer</span> 
                <span className="code-operator"> = </span>
                <span className="code-string">"Chanderveer"</span>
                <span className="code-punctuation">;</span>
              </div>
              <div className="code-line">
                <span className="code-variable">developer</span>
                <span className="code-punctuation">.</span>
                <span className="code-method">skills</span>
                <span className="code-punctuation">(</span>
                <span className="code-string">"AI"</span>
                <span className="code-punctuation">);</span>
              </div>
              <div className="code-line">
                <span className="code-variable">developer</span>
                <span className="code-punctuation">.</span>
                <span className="code-method">create</span>
                <span className="code-punctuation">(</span>
                <span className="code-string">"magic"</span>
                <span className="code-punctuation">);</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
      
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="scroll-arrow"></div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
};

export default Hero; 