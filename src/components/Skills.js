import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      skills: [
        { name: "Python", level: 95, color: "#3776ab" },
        { name: "JavaScript", level: 90, color: "#f7df1e" },
        { name: "C++", level: 85, color: "#00599c" },
        { name: "Java", level: 80, color: "#ed8b00" },
        { name: "C", level: 75, color: "#a8b9cc" }
      ]
    },
    {
      title: "Web Development",
      icon: "🌐",
      skills: [
        { name: "React.js", level: 95, color: "#61dafb" },
        { name: "Node.js", level: 90, color: "#339933" },
        { name: "Django", level: 90, color: "#092e20" },
        { name: "Express.js", level: 85, color: "#000000" },
        { name: "HTML/CSS", level: 95, color: "#e34f26" },
        { name: "Bootstrap", level: 80, color: "#7952b3" }
      ]
    },
    {
      title: "AI & Machine Learning",
      icon: "🤖",
      skills: [
        { name: "LLM Integration", level: 95, color: "#ff6b6b" },
        { name: "RAG Pipelines", level: 90, color: "#4ecdc4" },
        { name: "Agentic AI", level: 90, color: "#e17055" },
        { name: "Google ADK", level: 85, color: "#4285f4" },
        { name: "Vector Embeddings", level: 85, color: "#45b7d1" },
        { name: "Prompt Engineering", level: 90, color: "#96ceb4" },
        { name: "YOLOv8", level: 80, color: "#ffeaa7" }
      ]
    },
    {
      title: "Databases",
      icon: "🗄️",
      skills: [
        { name: "MongoDB", level: 90, color: "#47a248" },
        { name: "PostgreSQL", level: 85, color: "#336791" },
        { name: "MySQL", level: 80, color: "#4479a1" },
        { name: "Weaviate", level: 85, color: "#64ffda" },
        { name: "Pinecone", level: 80, color: "#bb86fc" },
        { name: "Neo4J", level: 75, color: "#008cc1" }
      ]
    },
    {
      title: "Data Engineering",
      icon: "📊",
      skills: [
        { name: "Apache NiFi", level: 90, color: "#728e9b" },
        { name: "WebSockets", level: 85, color: "#010101" },
        { name: "Load Testing", level: 80, color: "#ff7675" },
        { name: "Streaming", level: 85, color: "#74b9ff" }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: "🛠️",
      skills: [
        { name: "GitHub", level: 95, color: "#181717" },
        { name: "Postman", level: 90, color: "#ff6c37" },
        { name: "Azure", level: 75, color: "#0078d4" },
        { name: "QGIS", level: 70, color: "#589632" },
        { name: "Locust", level: 80, color: "#00d4aa" }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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

  const skillVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: {
        duration: 1.5,
        ease: "easeOut",
        delay: 0.2
      }
    })
  };

  return (
    <section id="skills" className="section">
      <motion.div 
        ref={ref}
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Technical Skills
        </motion.h2>
        
        <motion.div className="skills-intro" variants={itemVariants}>
          <p>
            With over 900+ DSA problems solved and hands-on experience in cutting-edge technologies, 
            I've developed expertise across the full stack of modern software development.
          </p>
        </motion.div>
        
        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={categoryIndex}
              className="skill-category"
              variants={itemVariants}
            >
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-title">{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    
                    <div className="skill-bar">
                      <motion.div 
                        className="skill-progress"
                        style={{ backgroundColor: skill.color }}
                        variants={skillVariants}
                        custom={skill.level}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div className="skills-summary" variants={itemVariants}>
          <div className="summary-stats">
            <div className="stat-item">
              <div className="stat-number">20+</div>
              <div className="stat-label">Technologies</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">900+</div>
              <div className="stat-label">Problems Solved</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Projects Built</div>
            </div>
          </div>
          
          <div className="platforms-info">
            <h4>Competitive Programming Platforms:</h4>
            <div className="platform-links">
              <a href="https://leetcode.com/u/chanderveersinghchauhan08/" target="_blank" rel="noopener noreferrer" className="platform-link leetcode">
                <span>LeetCode</span>
                <span className="platform-stats">900+ problems</span>
              </a>
              <a href="https://auth.geeksforgeeks.org/user/chanderveersinghchauhan08/practice" target="_blank" rel="noopener noreferrer" className="platform-link gfg">
                <span>GeeksforGeeks</span>
                <span className="platform-stats">Active contributor</span>
              </a>
              <a href="https://www.naukri.com/code360/profile/c5adb367-5879-43b6-8cae-a90ed8dccf9f" target="_blank" rel="noopener noreferrer" className="platform-link codestudio">
                <span>CodeStudio</span>
                <span className="platform-stats">Regular practice</span>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills; 