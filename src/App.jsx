import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import InquiryForm from './components/InquiryForm.jsx';
import Footer from './components/Footer.jsx';
import { useScrollReveal } from './hooks/useAnimations.js';
import './App.css';

export default function App() {
  useScrollReveal();
  const isTermsPage = window.location.pathname.toLowerCase().startsWith('/terms');
  const isPrivacyPage = window.location.pathname.toLowerCase().startsWith('/privacy');

  if (isTermsPage || isPrivacyPage) {
    return (
      <div className="app-layout">
        <Navbar />
        <main className="policy-page-main">
          <section className="section policy-section">
            <div className="container policy-container">
              <span className="section-tag">{isTermsPage ? 'Terms' : 'Privacy'}</span>
              {isTermsPage ? (
                <>
                  <h1 className="section-title">Terms and Conditions</h1>
                  <p className="policy-updated">Last updated: June 1, 2026</p>
                  <div className="policy-content premium-card">
                    <h2>1. Services</h2>
                    <p>Polaris provides agency-managed website, app, design, and video editing services. We may work with trusted developers, editors, and designers to complete client projects under Polaris management.</p>
                    <h2>2. Project Scope</h2>
                    <p>Project timelines, deliverables, pricing, revisions, and payment terms are confirmed separately before work begins. Any extra work outside the agreed scope may require additional charges or timeline changes.</p>
                    <h2>3. Client Responsibilities</h2>
                    <p>Clients must provide accurate project details, required assets, feedback, approvals, and any permissions needed to use provided content.</p>
                    <h2>4. Payments</h2>
                    <p>Work may require advance payment, milestone payments, or full payment depending on the project. Final files may be delivered after agreed payments are complete.</p>
                    <h2>5. Revisions</h2>
                    <p>Reasonable revisions are included only when specified in the project agreement. Revision requests must relate to the agreed scope and brief.</p>
                    <h2>6. Portfolio and Work Samples</h2>
                    <p>Polaris may share work samples privately through approved links when relevant. Public use of client work requires permission.</p>
                    <h2>7. Limitation of Liability</h2>
                    <p>Polaris is not liable for indirect losses, platform issues, third-party service outages, or losses caused by incomplete or inaccurate client information.</p>
                    <h2>8. Contact</h2>
                    <p>For questions about these terms, contact Polaris at pforpolaris@gmail.com.</p>
                  </div>
                </>
              ) : (
                <>
                  <h1 className="section-title">Privacy Policy</h1>
                  <p className="policy-updated">Last updated: June 1, 2026</p>
                  <div className="policy-content premium-card">
                    <h2>1. Information We Collect</h2>
                    <p>We collect details you submit through the enquiry form, including your name, email, company or channel name, selected service, budget, and project description.</p>
                    <h2>2. How We Use Information</h2>
                    <p>We use enquiry information to contact you, understand your project, prepare proposals, manage delivery, and improve our services.</p>
                    <h2>3. Email Communication</h2>
                    <p>When you submit an enquiry, your details may be emailed to Polaris so we can respond to your request.</p>
                    <h2>4. Sharing Information</h2>
                    <p>We do not sell personal information. We may share only the details needed with trusted team members or collaborators involved in reviewing or delivering your project.</p>
                    <h2>5. Data Storage</h2>
                    <p>Enquiries may be stored locally on our server and in email records. We take reasonable steps to protect the information we receive.</p>
                    <h2>6. Third-Party Services</h2>
                    <p>We may use services such as email providers, hosting providers, Google Drive, or communication tools to manage project enquiries and delivery.</p>
                    <h2>7. Your Rights</h2>
                    <p>You can request correction or deletion of your submitted information by contacting us.</p>
                    <h2>8. Contact</h2>
                    <p>For privacy questions, contact Polaris at pforpolaris@gmail.com.</p>
                  </div>
                </>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Navbar />
      <Hero />

      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-header scroll-reveal">
            <span className="section-tag">Our Capabilities</span>
            <h2 className="section-title">Client Work Delivered by Our Managed Team</h2>
            <p className="section-description">
              Polaris takes the project from the client, plans the delivery, assigns the right developers or editors, and manages quality until the work is shipped.
            </p>
          </div>

          <div className="services-grid scroll-reveal stagger-children">
            <div className="service-card premium-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </div>
              <h3>Website & App Development</h3>
              <p>
                We build client websites, landing pages, dashboards, and web apps through trusted developers in our network, while Polaris manages scope, review, and delivery.
              </p>
              <ul className="service-bullets">
                <li>Business websites and landing pages</li>
                <li>React, Next.js, dashboards, and portals</li>
                <li>Responsive UI built from your brief</li>
                <li>Project management handled by Polaris</li>
              </ul>
            </div>

            <div className="service-card premium-card">
              <div className="service-icon-box gold">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>
              </div>
              <h3>Cinematic Video Editing</h3>
              <p>
                We turn client footage into polished edits through handpicked video editors, then review pacing, sound, graphics, and final delivery before it reaches you.
              </p>
              <ul className="service-bullets">
                <li>YouTube and short-form social edits</li>
                <li>Brand videos, promos, and reels</li>
                <li>Sound design, subtitles, and motion graphics</li>
                <li>Final quality check by our agency team</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="section process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Agency Workflow</span>
            <h2 className="section-title">How Polaris Handles Client Work</h2>
            <p className="section-description">
              Clients work with Polaris as one agency. We handle the brief, choose the right people, review quality, and deliver the final result.
            </p>
          </div>

          <div className="process-grid-agency">
            <div className="process-card premium-card">
              <span className="process-number">01</span>
              <h3>Understand the Brief</h3>
              <p>We clarify the website, app, design, or video editing work you need and define the delivery scope.</p>
            </div>
            <div className="process-card premium-card">
              <span className="process-number">02</span>
              <h3>Assign the Team</h3>
              <p>Polaris picks the right developer, editor, or designer from our trusted network for that specific job.</p>
            </div>
            <div className="process-card premium-card">
              <span className="process-number">03</span>
              <h3>Review the Work</h3>
              <p>We check drafts, request improvements, and make sure the output matches the client brief before handoff.</p>
            </div>
            <div className="process-card premium-card">
              <span className="process-number">04</span>
              <h3>Deliver Through Polaris</h3>
              <p>You receive the final work from Polaris with one point of contact instead of managing multiple creators.</p>
            </div>
          </div>
        </div>
      </section>

      <InquiryForm />
      <Footer />
    </div>
  );
}
