import React, { useRef, useState } from 'react';
import './InquiryForm.css';

const API_URL = '/api/inquiry';

const formatAmount = (currency, value) => {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue) || numericValue <= 0) return '';
  return `${currency} ${numericValue.toLocaleString('en-IN')}`;
};

export default function InquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceType: 'Development',
    projectDetails: '',
    budgetAmount: '',
    budgetCurrency: 'INR'
  });
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setSubmitError('');
  };

  const validateForm = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.projectDetails.trim()) tempErrors.projectDetails = 'Please share some details about your project';
    if (!formatAmount(formData.budgetCurrency, formData.budgetAmount)) {
      tempErrors.budgetAmount = 'Please enter a valid budget amount';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const inquiryPayload = {
        ...formData,
        budget: formatAmount(formData.budgetCurrency, formData.budgetAmount)
      };

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryPayload)
      });

      const result = await response.json();

      if (result.success) {
        setSubmitSuccess(true);
        console.log('[Polaris Backend] Inquiry saved:', result.inquiry);
      } else {
        setSubmitError(result.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error('Network error:', err);
      setSubmitError('Could not connect to the server. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitSuccess(false);
    setSubmitError('');
    setFormData({
      name: '',
      email: '',
      company: '',
      serviceType: 'Development',
      projectDetails: '',
      budgetAmount: '',
      budgetCurrency: 'INR'
    });
    setErrors({});
  };

  return (
    <section id="inquire" className="section inquiry-section">
      <div className="container">
        <div className="section-header scroll-reveal">
          <span className="section-tag">Start a Project</span>
          <h2 className="section-title">Give Polaris the Work. We Handle the Team.</h2>
          <p className="section-description">
            Tell us what you need built or edited. We will review the scope, choose the right people from our network, and manage delivery for you.
          </p>
        </div>

        <div className="inquiry-card-container scroll-reveal">
          <div className="inquiry-card-header-bar">
            <div className="header-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </div>
            <div>
              <h3 className="inquiry-card-title">Project Inquiry</h3>
              <p className="inquiry-card-subtitle">Free consultation - 24h response - agency-managed delivery</p>
            </div>
          </div>

          <div className="inquiry-form-wrapper">
            {submitSuccess ? (
              <div className="success-state animated">
                <div className="success-icon-wrapper">
                  <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                    <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
                    <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                  </svg>
                </div>
                <h3>Inquiry Received!</h3>
                <p className="success-msg">
                  Thank you! Polaris will review your project details and get back to you within 24 hours with the next steps.
                </p>
                <div className="success-footer">
                  <button className="btn btn-secondary" onClick={handleReset}>
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit} ref={formRef} noValidate>
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label htmlFor="client-name">Your Full Name <span className="req">*</span></label>
                    <input
                      type="text"
                      id="client-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={errors.name ? 'input-error' : ''}
                      placeholder="John Doe"
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="client-email">Business Email <span className="req">*</span></label>
                    <input
                      type="email"
                      id="client-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? 'input-error' : ''}
                      placeholder="john@company.com"
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="client-company">Company / Channel Name</label>
                    <input
                      type="text"
                      id="client-company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Brand, business, or creator channel"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="client-service">Service Needed</label>
                    <select
                      id="client-service"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                    >
                      <option value="Development">Website / App Development</option>
                      <option value="Video Editing">Video Editing</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Both">Website + Video Package</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="client-budget-amount">Project Budget <span className="req">*</span></label>
                    <div className={`budget-field ${errors.budgetAmount ? 'input-error' : ''}`}>
                      <input
                        type="number"
                        id="client-budget-amount"
                        name="budgetAmount"
                        value={formData.budgetAmount}
                        onChange={handleChange}
                        min="1"
                        step="1000"
                        inputMode="numeric"
                        placeholder="75000"
                      />
                      <select
                        id="client-budget-currency"
                        name="budgetCurrency"
                        value={formData.budgetCurrency}
                        onChange={handleChange}
                        aria-label="Budget currency"
                      >
                        <option value="INR">INR</option>
                        <option value="USD">USD</option>
                      </select>
                    </div>
                    {errors.budgetAmount && <span className="error-text">{errors.budgetAmount}</span>}
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="client-details">Briefly Describe the Work <span className="req">*</span></label>
                    <textarea
                      id="client-details"
                      name="projectDetails"
                      value={formData.projectDetails}
                      onChange={handleChange}
                      className={errors.projectDetails ? 'input-error' : ''}
                      placeholder="e.g. Build my business website, edit a 10-minute YouTube video, or create a landing page for my service..."
                      rows="4"
                    ></textarea>
                    {errors.projectDetails && <span className="error-text">{errors.projectDetails}</span>}
                  </div>
                </div>

                {submitError && (
                  <div className="submit-error-banner">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-gold btn-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="loading-spinner-wrapper">
                        <span className="spinner"></span>
                        Sending Inquiry...
                      </span>
                    ) : (
                      "Send Project Inquiry"
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
