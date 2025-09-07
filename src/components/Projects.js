import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaCode, FaRocket } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      title: "ShoeStore E-commerce App",
      emoji: "👟",
      description: "A comprehensive MERN stack e-commerce platform for shoe enthusiasts with modern UI and secure payment integration.",
      features: [
        "User authentication with JWT",
        "Shopping cart and wishlist functionality", 
        "Secure payment gateway integration",
        "Admin dashboard for inventory management",
        "Order tracking and email notifications",
        "Responsive design for all devices"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Bootstrap"],
      githubLink: "https://github.com/majinchandu/shoeStore-App",
      liveLink: "https://6683e54e2abdb246190b6675--effulgent-rabanadas-b1f708.netlify.app/",
      category: "Full-Stack"
    },
    {
      title: "Agentic AI Football Coach",
      emoji: "⚽",
      description: "An AI-driven football analysis toolkit that provides tactical insights, player comparisons, and visual breakdowns using advanced ML models.",
      features: [
        "Match data analysis and tactical insights",
        "Player similarity analysis using AI",
        "Formation analysis and event trends",
        "Interactive visualizations and heatmaps",
        "Command-line and web interfaces",
        "StatsBomb open data integration"
      ],
      technologies: ["Python", "Streamlit", "Google Gemini API", "Matplotlib", "Seaborn", "StatsBomb"],
      githubLink: "https://github.com/majinchandu/Agentic_AI_Football_Coach",
      liveLink: null, // No live demo available
      category: "AI/ML"
    },
    {
      title: "VanRakshak - Environmental Analytics",
      emoji: "🌱",
      description: "A comprehensive environmental monitoring platform using satellite imagery and AI for forest conservation and land classification.",
      features: [
        "Sentinel-2 satellite imagery integration",
        "YOLOv8-powered land classification",
        "AI-driven plantation planning (10-year forecasts)",
        "Real-time GIS dashboards",
        "WebSocket-based citizen engagement chatbot",
        "Scalable microservices architecture"
      ],
      technologies: ["Django", "React", "PostgreSQL", "YOLOv8", "Gemini API", "Weaviate", "WebSocket"],
      githubLink: "https://github.com/ChanderveerSinghShorthillsAI/vanrakshak",
      liveLink: "https://vanrakshak.shorthills.ai/",
      category: "AI/ML",
      isPrivateRepo: true
    },
    {
      title: "InsightSphere - Financial Intelligence",
      emoji: "📊",
      description: "An agentic AI platform for financial analysis with 8 specialized agents processing earnings calls and generating market insights.",
      features: [
        "8 specialized AI agents for financial analysis",
        "Automated earnings call processing",
        "Real-time financial metrics extraction",
        "Excel model comparisons with S3 integration",
        "Automated alerts and notifications",
        "Robust error handling and logging"
      ],
      technologies: ["Django REST", "Google Gemini AI", "S3", "Locust", "WebSocket", "PostgreSQL", "GenAI", "Agentic AI", "Google ADK"],
      githubLink: "https://github.com/ChanderveerSinghShorthillsAI/insight-sphere-BE",
      liveLink: null, // Company project - no public demo
      category: "AI/ML",
      isPrivateRepo: true
    },
    {
      title: "DTU Admin Office Portal",
      emoji: "🏛️",
      description: "A comprehensive admin management system for Delhi Technological University with role-based access and task management.",
      features: [
        "Role-based access control (Admin/Employee/Student)",
        "Task assignment and tracking system",
        "Document management and sharing",
        "Employee categorization by departments",
        "Password management and security",
        "Responsive design for all devices"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Bootstrap", "JWT"],
      githubLink: "https://github.com/majinchandu/DTU-ADMIN-OFFICE",
      liveLink: "https://66855c37efca7e247bec7a23--guileless-lamington-f5c61f.netlify.app/",
      category: "Full-Stack"
    },
    {
      title: "DRDO Internal Mail Server",
      emoji: "🔒",
      description: "A secure local mail server system developed for DRDO employees to facilitate internal data sharing and communication within the organization.",
      features: [
        "Local mail server implementation using HmailServer",
        "Internal domain setup (drdo.local) for secure communication",
        "Thunderbird integration for desktop mail client",
        "Roundcube web interface with XAMPP hosting",
        "Virtual Machine testing environment setup",
        "Comprehensive mail server functionality and security"
      ],
      technologies: ["HmailServer", "Thunderbird", "Roundcube", "XAMPP", "Virtual Machine", "Mail Server Administration"],
      githubLink: null,
      liveLink: null,
      category: "System Administration",
      isClassified: true
    }
  ];

  const categories = ['All', 'Full-Stack', 'AI/ML', 'System Administration'];
  
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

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
    <section id="projects" className="section">
      <motion.div 
        ref={ref}
        className="projects-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Featured Projects
        </motion.h2>
        
        <motion.div className="projects-intro" variants={itemVariants}>
          <p>
            A showcase of my technical expertise across full-stack development, 
            AI/ML applications, and innovative solutions that solve real-world problems.
          </p>
        </motion.div>
        
        <motion.div className="project-filters" variants={itemVariants}>
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>
        
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.div 
              key={index}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="project-header">
                <div className="project-emoji">{project.emoji}</div>
                <div className="project-category">{project.category}</div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="project-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
              
              <div className="project-links">
                {project.githubLink && !project.isPrivateRepo && (
                  <motion.a 
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link github"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaGithub />
                    <span>Code</span>
                  </motion.a>
                )}
                
                {project.isPrivateRepo && (
                  <div className="project-note private">
                    <FaGithub />
                    <span>Private Company Repository</span>
                  </div>
                )}
                
                {project.isClassified && (
                  <div className="project-note classified">
                    <FaCode />
                    <span>Classified Government Project</span>
                  </div>
                )}
                
                {project.liveLink && (
                  <motion.a 
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link live"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaExternalLinkAlt />
                    <span>Live Demo</span>
                  </motion.a>
                )}
                
                {!project.liveLink && !project.githubLink && !project.isPrivateRepo && !project.isClassified && (
                  <div className="project-note">
                    <FaCode />
                    <span>Proprietary/Private Project</span>
                  </div>
                )}
              </div>
              

            </motion.div>
          ))}
        </div>
        
        <motion.div className="projects-cta" variants={itemVariants}>
          <h3>Want to see more?</h3>
          <p>Check out my GitHub for additional projects and contributions</p>
          <motion.a 
            href="https://github.com/majinchandu" 
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub />
            <span>View All Projects</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects; 