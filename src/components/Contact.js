import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { useForm } from '@formspree/react';
import './Contact.css';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [state, handleSubmit] = useForm("xandapyg");
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const onSubmit = async (e) => {
    const result = await handleSubmit(e);
    if (result) {
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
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
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="contact" className="section">
      <motion.div 
        ref={ref}
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Get In Touch
        </motion.h2>
        
        <motion.div className="contact-intro" variants={itemVariants}>
          <p>
            I'm always open to discussing new opportunities, interesting projects, 
            or just having a chat about technology and innovation. Let's connect!
          </p>
        </motion.div>
        
        <div className="contact-content">
          <motion.div className="contact-info" variants={itemVariants}>
            <h3>Let's Connect</h3>
            <p>
              Whether you're looking to collaborate on a project, need consultation, 
              or want to discuss the latest in AI and web development, I'd love to hear from you.
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <FaEnvelope />
                </div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <a href="mailto:chanderveersinghchauhan08@gmail.com">
                    chanderveersinghchauhan08@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <FaPhone />
                </div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <a href="tel:+917838569610">+91 7838569610</a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact-text">
                  <h4>Location</h4>
                  <span>Delhi, India</span>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <h4>Follow Me</h4>
              <div className="social-icons">
                <motion.a 
                  href="https://github.com/majinchandu" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link github"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaGithub />
                </motion.a>
                
                <motion.a 
                  href="https://www.linkedin.com/in/chanderveer-singh-chauhan-a48889245/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link linkedin"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaLinkedin />
                </motion.a>
              </div>
            </div>
          </motion.div>
          
          <motion.div className="contact-form-container" variants={itemVariants}>
            <form className="contact-form" onSubmit={onSubmit}>
              <h3>Send Message</h3>
              
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="6"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              
              <motion.button 
                type="submit"
                className={`submit-btn ${state.submitting ? 'submitting' : ''} ${state.succeeded ? 'success' : ''} ${state.errors && state.errors.length > 0 ? 'error' : ''}`}
                disabled={state.submitting}
                whileHover={!state.submitting ? { scale: 1.05 } : {}}
                whileTap={!state.submitting ? { scale: 0.95 } : {}}
              >
                {state.submitting ? (
                  <>
                    <div className="spinner"></div>
                    <span>Sending...</span>
                  </>
                ) : state.succeeded ? (
                  <>
                    <FaCheckCircle />
                    <span>Message Sent!</span>
                  </>
                ) : state.errors && state.errors.length > 0 ? (
                  <>
                    <FaExclamationTriangle />
                    <span>Failed to Send</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
              
              {state.succeeded && (
                <motion.div 
                  className="success-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  Thank you! Your message has been sent successfully. I'll get back to you soon.
                </motion.div>
              )}
              
              {state.errors && state.errors.length > 0 && (
                <motion.div 
                  className="error-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  Sorry, there was an error sending your message. Please try again or contact me directly at chanderveersinghchauhan08@gmail.com
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
        
        <motion.div className="contact-footer" variants={itemVariants}>
          <div className="footer-content">
            <div className="footer-text">
              <h4>Chanderveer Singh Chauhan</h4>
              <p>Software Engineer passionate about AI and innovation</p>
            </div>
            
            <div className="footer-links">
              <motion.a 
                href="/resume_chanderveer_chauhan.pdf"
                download
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Resume
              </motion.a>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2025 Chanderveer Singh Chauhan. Built with React and passion for space exploration.</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact; 