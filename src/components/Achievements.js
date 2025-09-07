import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaTrophy, FaMedal, FaStar, FaAward, FaExternalLinkAlt } from 'react-icons/fa';
import './Achievements.css';

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const achievements = [
    {
      title: "JEE MAINS Excellence",
      description: "Scored 97 percentile with rank 27K out of 10 Lakh candidates",
      icon: <FaTrophy />,
      category: "Academic",
      year: "2021",
      details: "Demonstrated exceptional problem-solving skills and mathematical aptitude",
      color: "#FFD700"
    },
    {
      title: "JEE ADVANCE Qualified",
      description: "Cleared JEE ADVANCE with 25K rank out of 2 Lakh candidates",
      icon: <FaMedal />,
      category: "Academic", 
      year: "2021",
      details: "Successfully qualified for admission to premier engineering institutes",
      color: "#C0C0C0"
    },
    {
      title: "Cricket Champion",
      description: "Secured First position in U-14 district level cricket",
      icon: <FaStar />,
      category: "Sports",
      year: "2018",
      details: "Led team to victory with exceptional batting and fielding performance",
      color: "#64ffda"
    },
    {
      title: "Football Excellence",
      description: "Played U-16 district level football with outstanding performance",
      icon: <FaAward />,
      category: "Sports",
      year: "2019", 
      details: "Demonstrated teamwork and athletic excellence at competitive level",
      color: "#bb86fc"
    },
    {
      title: "Forest Stack AI Challenge Finalist",
      description: "Finalists among 120+ startups in Forest Stack AI Innovation Challenge",
      icon: <FaTrophy />,
      category: "Innovation",
      year: "2024",
      details: "Hosted by Rajasthan Government, showcased innovative AI solutions for environmental challenges",
      color: "#cf6679",
      link: "#"
    },
    {
      title: "Rising Star Award",
      description: "Outstanding performance as the top intern at the company",
      icon: <FaStar />,
      category: "Professional",
      year: "2024",
      details: "Recognized for exceptional contribution and leadership during internship",
      color: "#ffeaa7",
      link: "https://www.linkedin.com/posts/chanderveer-singh-chauhan-a48889245_gratitude-employeerecognition-award-activity-7348755980245004290-RTSm?utm_source=share&utm_medium=member_android&rcm=ACoAADzR-pgBGPp2a8CtF0C_Oa8ZgfwcNfawTMM"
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

  const categories = ["All", "Academic", "Sports", "Innovation", "Professional"];
  const [activeCategory, setActiveCategory] = React.useState("All");

  const filteredAchievements = activeCategory === "All" 
    ? achievements 
    : achievements.filter(achievement => achievement.category === activeCategory);

  return (
    <section id="achievements" className="section">
      <motion.div 
        ref={ref}
        className="achievements-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Achievements & Awards
        </motion.h2>
        
        <motion.div className="achievements-intro" variants={itemVariants}>
          <p>
            A collection of milestones and recognitions that reflect my dedication to 
            excellence across academics, sports, innovation, and professional development.
          </p>
        </motion.div>
        
        <motion.div className="achievement-filters" variants={itemVariants}>
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>
        
        <div className="achievements-grid">
          {filteredAchievements.map((achievement, index) => (
            <motion.div 
              key={index}
              className="achievement-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="achievement-header">
                <div 
                  className="achievement-icon"
                  style={{ color: achievement.color }}
                >
                  {achievement.icon}
                </div>
                <div className="achievement-meta">
                  <span className={`category-badge ${achievement.category.toLowerCase()}`}>
                    {achievement.category}
                  </span>
                  <span className="achievement-year">{achievement.year}</span>
                </div>
              </div>
              
              <div className="achievement-content">
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">{achievement.description}</p>
                <p className="achievement-details">{achievement.details}</p>
                
                {achievement.link && (
                  <motion.a 
                    href={achievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="achievement-link"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaExternalLinkAlt />
                    <span>View Details</span>
                  </motion.a>
                )}
              </div>
              
              <div className="achievement-glow" style={{ background: `radial-gradient(circle, ${achievement.color}20 0%, transparent 70%)` }}></div>
            </motion.div>
          ))}
        </div>
        
        <motion.div className="achievements-summary" variants={itemVariants}>
          <h3>Achievement Highlights</h3>
          <div className="summary-stats">
            <div className="stat-item">
              <div className="stat-number">97</div>
              <div className="stat-label">JEE Percentile</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">6</div>
              <div className="stat-label">Major Awards</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2</div>
              <div className="stat-label">Sports Titles</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1</div>
              <div className="stat-label">Innovation Finalist</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Achievements; 