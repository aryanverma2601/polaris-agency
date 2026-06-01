import React from 'react';
import './Hero.css';

export default function Hero() {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Populate input field with request detail if clicked
      if (id === 'inquire') {
        const messageInput = document.querySelector('textarea[name="projectDetails"]');
        if (messageInput) {
          messageInput.focus();
        }
      }
    }
  };

  return (
    <header id="hero" className="hero-section">
      <div className="bg-grid-overlay"></div>
      
      <div className="container hero-container">
        <div className="hero-content animated">
          <div className="hero-badge">
            <span className="dot"></span>
            <span>Agency-led delivery team</span>
          </div>
          
          <h1 className="hero-title">
            We take client projects and deliver them through our trusted <span className="underline-gold">developers</span> & <span className="underline-gold">editors</span>.
          </h1>
          
          <p className="hero-subtitle">
            Polaris is not a hiring platform. We are an agency for websites, apps, and video editing: you give us the work, we assign the right creator, manage the process, and deliver polished output under one team.
          </p>
          
          <div className="hero-actions">
            <a 
              href="#inquire" 
              onClick={(e) => handleScrollTo(e, 'inquire')} 
              className="btn btn-primary"
            >
              Start a Project
            </a>
            <a 
              href="#process" 
              onClick={(e) => handleScrollTo(e, 'process')} 
              className="btn btn-secondary"
            >
              See Process
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">1</span>
              <span className="stat-label">Agency Contact</span>
            </div>
            <div className="stat-item">
              <span className="stat-divider"></span>
            </div>
            <div className="stat-item">
              <span className="stat-num">24h</span>
              <span className="stat-label">Project Review</span>
            </div>
            <div className="stat-item">
              <span className="stat-divider"></span>
            </div>
            <div className="stat-item">
              <span className="stat-num">QA</span>
              <span className="stat-label">Before Delivery</span>
            </div>
          </div>
        </div>

        {/* Floating Mockup Graphics */}
        <div className="hero-graphics animated anim-delay-2">
          {/* Developer Card */}
          <div className="floating-card dev-card">
            <div className="card-header-bar">
              <span className="circle red"></span>
              <span className="circle yellow"></span>
              <span className="circle green"></span>
              <span className="card-tab-title">App.jsx</span>
            </div>
            <div className="card-code-body">
              <p className="code-line"><span className="keyword">import</span> React <span className="keyword">from</span> <span className="string">'react'</span>;</p>
              <p className="code-line"><span className="keyword">const</span> <span className="function">ClientBuild</span> = () =&gt; &#123;</p>
              <p className="code-line indent-1"><span className="keyword">const</span> team = <span className="function">assignPolarisTeam</span>();</p>
              <p className="code-line indent-1"><span className="keyword">return</span> &lt;<span className="tag">Delivery</span> status=<span className="string">"reviewed"</span> /&gt;;</p>
              <p className="code-line">&#125;;</p>
            </div>
            <div className="card-footer-badge">
              <span className="label">Agency QA</span>
              <span className="val">Ready</span>
            </div>
          </div>

          {/* Video Editor Card */}
          <div className="floating-card edit-card">
            <div className="card-header-bar">
              <span className="circle red"></span>
              <span className="circle yellow"></span>
              <span className="circle green"></span>
              <span className="card-tab-title">Timeline_v1.pr</span>
            </div>
            <div className="timeline-body">
              <div className="waveforms">
                <div className="wave-bar" style={{height: '14px'}}></div>
                <div className="wave-bar" style={{height: '24px'}}></div>
                <div className="wave-bar" style={{height: '10px'}}></div>
                <div className="wave-bar" style={{height: '32px'}}></div>
                <div className="wave-bar" style={{height: '18px'}}></div>
                <div className="wave-bar" style={{height: '28px'}}></div>
              </div>
              <div className="timeline-tracks">
                <div className="track track-1">Video Edit Layer</div>
                <div className="track track-2">Sound FX & Music</div>
              </div>
            </div>
            <div className="card-footer-badge gold">
              <span className="label">Render Complete</span>
              <span className="val">4K UHD</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trusted Tech and Tools Stack Bar */}
      <div className="tech-stack-bar">
        <div className="container stack-container">
          <span className="stack-title">Services and tools we support</span>
          <div className="stack-logos">
            <span className="logo-item">React.js</span>
            <span className="logo-item">Next.js</span>
            <span className="logo-item">Premiere Pro</span>
            <span className="logo-item">DaVinci Resolve</span>
            <span className="logo-item">UI/UX Figma</span>
            <span className="logo-item">Node.js / Go</span>
          </div>
        </div>
      </div>
    </header>
  );
}
