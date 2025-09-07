import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCalendarAlt, FaMapMarkerAlt, FaExternalLinkAlt, FaCertificate } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      title: "Software Engineer I",
      company: "Shorthills AI",
      duration: "Feb 2025 – Present",
      location: "Gurgaon, Haryana",
      type: "Full-time",
      achievements: [
        "Built a Django–React–PostgreSQL platform for environmental analytics. Integrated Sentinel-2 imagery & YOLOv8 for land classification.",
        "Developed AI-powered 10 year plantation and economics planning using Gemini API, RAG, and Weaviate.",
        "Delivered real-time GIS dashboards and a WebSocket-based citizen chatbot with secure, context-aware interactions and caching.",
        "Built an agentic AI–driven financial intelligence platform using Django REST Framework, orchestrating 8 specialized agents.",
        "Conducted load testing with Locust to benchmark WebSocket performance, ensuring a scalable and production-ready architecture.",
        "Enhanced LightRAG with scalable retrieval via Weaviate and Pinecone. Built async vector pipelines and automated index management.",
        "Created a football-focused QA chatbot using Streamlit and Sentence Transformers with custom evaluation suite.",
        "Designed end-to-end data pipeline using Apache NiFi for competitor analysis and automated marketing content generation."
      ],
      technologies: ["Django", "React", "PostgreSQL", "YOLOv8", "Gemini API", "RAG", "Weaviate", "Pinecone", "Apache NiFi", "WebSocket", "Locust", "S3" , "GenAI", "Agentic AI", "Google ADK"]
    },
    {
      title: "SWE Intern",
      company: "Defence Research and Development Organisation (DRDO)",
      duration: "Jun 2024 - Aug 2024",
      location: "Delhi, India",
      type: "Internship",
      certificateLink: "https://drive.google.com/file/d/1N7iMBaORefSQM8GVgl1I4krGqC5DzvlF/view?usp=drive_link",
      achievements: [
        "Created a local mail server for the employees of DRDO named as drdo.local for their internal sharing of data and information.",
        "Used HmailServer as the primary mail server for its implementation. Learned all the functionalities and technicalities of the HmailServer.",
        "Used Thunderbird app as a mail receiving and sending platform and used Roundcube with Xampp to host the mail server on the browser.",
        "Learned about Virtual Machine for the testing purposes of the HmailServer and implemented secure internal communication protocols."
      ],
      technologies: ["HmailServer", "Thunderbird", "Roundcube", "Xampp", "Virtual Machines", "Network Security"]
    },
    {
      title: "SDE Intern",
      company: "DTU USIP",
      duration: "Feb 2023 - May 2023",
      location: "Delhi, India",
      type: "Internship",
      certificateLink: "https://drive.google.com/file/d/1r5Xw2D49fOMAIaXzKysbDaXowfzatbp8/view?usp=drive_link",
      achievements: [
        "Developed a full-stack MERN website under the guidance of Mr. Anil Kumar, Senior Professor and Head of General Admin Office at DTU.",
        "The website features an Admin Portal, Employees Portal, and a user-friendly interface for students.",
        "Students can access important documents such as leave applications and employee information.",
        "Admin can assign tasks to employees, create new employee logins, change passwords and manage accounts.",
        "Employees are categorized by departments (e.g., Tender, DGHS, Basic Facilities), ensuring focused work assignments."
      ],
      technologies: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap", "Node.js", "Express.js", "MongoDB"]
    }
  ];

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
    <section id="experience" className="section">
      <motion.div 
        ref={ref}
        className="experience-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Professional Experience
        </motion.h2>
        
        <motion.div className="experience-intro" variants={itemVariants}>
          <p>
            My journey through innovative companies and organizations, building scalable solutions 
            and contributing to cutting-edge projects in AI, web development, and enterprise systems.
          </p>
        </motion.div>
        
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              className="experience-item"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="experience-marker"></div>
              
              <div className="experience-content">
                <div className="experience-header">
                  <div className="experience-title-section">
                    <h3 className="experience-title">{exp.title}</h3>
                    <h4 className="experience-company">{exp.company}</h4>
                  </div>
                  
                  <div className="experience-meta">
                    <div className="experience-duration">
                      <FaCalendarAlt />
                      <span>{exp.duration}</span>
                    </div>
                    
                    <div className="experience-location">
                      <FaMapMarkerAlt />
                      <span>{exp.location}</span>
                    </div>
                    
                    <div className={`experience-type ${exp.type.toLowerCase()}`}>
                      {exp.type}
                    </div>
                    
                    {exp.certificateLink && (
                      <motion.a 
                        href={exp.certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="certificate-link"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        title="View Certificate"
                      >
                        <FaCertificate />
                        <span>Certificate</span>
                      </motion.a>
                    )}
                  </div>
                </div>
                
                <div className="experience-achievements">
                  <h5>Key Achievements & Responsibilities:</h5>
                  <ul>
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="experience-technologies">
                  <h5>Technologies Used:</h5>
                  <div className="tech-tags">
                    {exp.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div className="experience-summary" variants={itemVariants}>
          <h3>Experience Highlights</h3>
          <div className="summary-stats">
            <div className="stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">8</div>
              <div className="stat-label">AI Agents Built</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3</div>
              <div className="stat-label">Organizations</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience; 