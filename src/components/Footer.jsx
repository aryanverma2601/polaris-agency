import React from 'react';
import './Footer.css';

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="footer-logo" onClick={handleScrollToTop}>
              <img src="/assets/polaris_logo.png" alt="Polaris Logo" className="footer-logo-img" />
              <span className="logo-text">POLARIS</span>
            </a>
            <p className="footer-tagline">
              Agency-managed website, app, and video editing work delivered through trusted creators.
            </p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Agency Services</h4>
              <ul>
                <li><a href="/#services">Our Capabilities</a></li>
                <li><a href="/#process">Delivery Process</a></li>
                <li><a href="/#inquire">Start a Project</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Workflow</h4>
              <ul>
                <li><a href="/terms">Terms and Conditions</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="/terms">Terms of Service</a></li>
                <li><a href="mailto:pforpolaris@gmail.com">pforpolaris@gmail.com</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Polaris Agency. All rights reserved.
          </p>
          
          <button className="back-to-top" onClick={handleScrollToTop} aria-label="Back to top">
            Back to Top
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
          </button>
        </div>

      </div>
    </footer>
  );
}
