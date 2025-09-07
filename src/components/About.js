import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="section">
      <motion.div 
        ref={ref}
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          About Me
        </motion.h2>
        
        <div className="about-content">
          <motion.div className="about-text" variants={itemVariants}>
            <div className="about-intro">
              <h3>Hello! I'm Chanderveer Singh Chauhan</h3>
              <p>
                I'm a passionate Software Engineer currently working at Shorthills AI, 
                where I specialize in building innovative AI-driven solutions and scalable 
                web applications. My journey in technology began during my B.Tech in 
                Electrical Engineering at Delhi Technological University, where I discovered 
                my love for programming and software development.
              </p>
            </div>
            
            <div className="about-details">
              <p>
                With expertise spanning across full-stack development, artificial intelligence, 
                and data engineering, I've had the privilege of working on diverse projects 
                from environmental analytics platforms to financial intelligence systems. 
                I'm particularly passionate about:
              </p>
              
              <ul className="about-highlights">
                <li>🚀 Building scalable AI-powered applications</li>
                <li>🌐 Creating modern web experiences with React , Django and MERN Stack </li>
                <li>🤖 Implementing advanced RAG pipelines and LLM integrations</li>
                <li>📊 Developing data engineering solutions with Apache NiFi</li>
                <li>⚡ Optimizing system performance and architecture</li>
              </ul>
              
              <p>
                When I'm not coding, you can find me exploring the latest in AI research, 
                contributing to open-source projects, or playing cricket and football. 
                I believe in continuous learning and am always excited to take on new 
                challenges that push the boundaries of what's possible with technology.
              </p>
            </div>
          </motion.div>
          
          <motion.div className="about-stats" variants={itemVariants}>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">900+</div>
                <div className="stat-label">DSA Problems Solved</div>
              </div>
              
              <div className="stat-item">
                <div className="stat-number">8.2</div>
                <div className="stat-label">CGPA (till 6th sem)</div>
              </div>
              
              <div className="stat-item">
                <div className="stat-number">3+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              
              <div className="stat-item">
                <div className="stat-number">20+</div>
                <div className="stat-label">Technologies</div>
              </div>
            </div>
            
            <div className="education-quick">
              <h4>Current Education</h4>
              <div className="education-item">
                <div className="education-degree">B.Tech Electrical Engineering</div>
                <div className="education-school">Delhi Technological University</div>
                <div className="education-year">2021 - 2025</div>
              </div>
            </div>
            
            <div className="location-info">
              <h4>Location & Contact</h4>
              <div className="location-details">
                <div className="location-item">📍 Delhi, India</div>
                <div className="location-item">📧 chanderveersinghchauhan08@gmail.com</div>
                <div className="location-item">📱 +91 7838569610</div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div className="about-journey" variants={itemVariants}>
          <h3>My Journey</h3>
          <div className="journey-timeline">
            <div className="journey-item">
              <div className="journey-year">2025</div>
              <div className="journey-content">
                <h4>Software Engineer I at Shorthills AI</h4>
                <p>Leading AI-driven projects and building scalable solutions</p>
              </div>
            </div>
            
            <div className="journey-item">
              <div className="journey-year">2024</div>
              <div className="journey-content">
                <h4>DRDO Intern</h4>
                <p>Developed internal communication systems and learned enterprise technologies</p>
              </div>
            </div>
            
            <div className="journey-item">
              <div className="journey-year">2023</div>
              <div className="journey-content">
                <h4>DTU USIP SDE Intern</h4>
                <p>Built full-stack MERN applications for university administration</p>
              </div>
            </div>
            
            <div className="journey-item">
              <div className="journey-year">2021</div>
              <div className="journey-content">
                <h4>Started B.Tech at DTU</h4>
                <p>Began my journey in Electrical Engineering with a focus on software</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About; 