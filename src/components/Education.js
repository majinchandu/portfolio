import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaTrophy } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const education = [
    {
      degree: "B.Tech (Electrical Engineering)",
      institution: "Delhi Technological University / Delhi College of Engineering",
      location: "Delhi, India",
      duration: "2021 - 2025",
      cgpa: "8.2 CGPA (till 6th semester)",
      description: "Focused on electrical engineering fundamentals with a strong emphasis on software development and programming.",
      subjects: [
        "Data Structures and Algorithms",
        "Object Oriented Programming", 
        "Database Management System",
        "Operating Systems",
        "System Design"
      ],
      icon: "🎓",
      status: "Current"
    },
    {
      degree: "CBSE (Class XII)",
      institution: "Prudence School, Dwarka",
      location: "Delhi, India",
      duration: "2021",
      cgpa: "89%",
      description: "Completed higher secondary education with excellent performance in Science stream.",
      subjects: [
        "Physics",
        "Chemistry", 
        "Mathematics",
        "Computer Science",
        "English"
      ],
      icon: "📚",
      status: "Completed"
    },
    {
      degree: "CBSE (Class X)",
      institution: "DPSG School, Gurgaon",
      location: "Haryana, India",
      duration: "2019",
      cgpa: "91%",
      description: "Strong foundation in core subjects with exceptional performance in mathematics and science.",
      subjects: [
        "Mathematics",
        "Science",
        "Social Studies",
        "English",
        "Hindi"
      ],
      icon: "🏫",
      status: "Completed"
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
    <section id="education" className="section">
      <motion.div 
        ref={ref}
        className="education-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Education
        </motion.h2>
        
        <motion.div className="education-intro" variants={itemVariants}>
          <p>
            My academic journey has provided me with a strong foundation in engineering principles 
            while fostering my passion for technology and software development.
          </p>
        </motion.div>
        
        <div className="education-timeline">
          {education.map((edu, index) => (
            <motion.div 
              key={index}
              className="education-item"
              variants={itemVariants}
            >
              <div className="education-marker">
                <div className="marker-dot">
                  <span className="education-icon">{edu.icon}</span>
                </div>
                <div className="marker-line"></div>
              </div>
              
              <div className="education-content">
                <div className="education-header">
                  <div className="education-title-section">
                    <h3 className="education-degree">{edu.degree}</h3>
                    <h4 className="education-institution">{edu.institution}</h4>
                  </div>
                  
                  <div className="education-meta">
                    <div className="education-duration">
                      <FaCalendarAlt className="meta-icon" />
                      <span>{edu.duration}</span>
                    </div>
                    <div className="education-location">
                      <FaMapMarkerAlt className="meta-icon" />
                      <span>{edu.location}</span>
                    </div>
                    <div className="education-status">
                      <span className={`status-badge ${edu.status.toLowerCase()}`}>
                        {edu.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="education-grade">
                  <FaTrophy className="grade-icon" />
                  <span className="grade-text">{edu.cgpa}</span>
                </div>
                
                <p className="education-description">{edu.description}</p>
                
                <div className="education-subjects">
                  <h5>Key Subjects:</h5>
                  <div className="subjects-list">
                    {edu.subjects.map((subject, subIndex) => (
                      <span key={subIndex} className="subject-tag">{subject}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div className="education-summary" variants={itemVariants}>
          <div className="summary-content">
            <h3>Academic Highlights</h3>
            <div className="highlights-grid">
              <div className="highlight-item">
                <div className="highlight-number">8.2</div>
                <div className="highlight-label">Current CGPA</div>
              </div>
              <div className="highlight-item">
                <div className="highlight-number">91%</div>
                <div className="highlight-label">Class X Score</div>
              </div>
              <div className="highlight-item">
                <div className="highlight-number">89%</div>
                <div className="highlight-label">Class XII Score</div>
              </div>
              <div className="highlight-item">
                <div className="highlight-number">2025</div>
                <div className="highlight-label">Expected Graduation</div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Education; 