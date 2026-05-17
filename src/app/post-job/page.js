"use client";
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from './page.module.css';

const CATEGORIES = ['Carpentry', 'Laborer', 'Electrical', 'Plumbing', 'Painting', 'Masonry'];
const TIMEFRAMES = ['As soon as possible', 'Within a week', 'Within a month', 'Flexible'];

export default function PostJob() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    timeframe: '',
    budget: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Project title is required';
    if (!formData.category) newErrors.category = 'Please select a category';
    if (!formData.description.trim()) newErrors.description = 'Please describe your project';
    else if (formData.description.length < 20) newErrors.description = 'Description is too short (min 20 chars)';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.timeframe) newErrors.timeframe = 'Please select a timeframe';
    if (!formData.budget.trim()) newErrors.budget = 'Please provide an estimated budget';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      window.scrollTo(0, 0);
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      window.scrollTo(0, 0);
      setStep(3);
    }
  };

  const handleBack = () => {
    window.scrollTo(0, 0);
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  // Render different steps
  const renderStep1 = () => (
    <div className="animate-fade-in">
      <h2 className={styles.stepTitle}>Project Details</h2>
      
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="title">What do you need done?</label>
        <span className={styles.hint}>e.g., Build a custom bookshelf, Repair leaky pipe</span>
        <input 
          type="text" 
          id="title"
          name="title"
          className={styles.input}
          value={formData.title}
          onChange={handleInputChange}
          placeholder="Short project title"
        />
        {errors.title && <span className={styles.error}><span className="material-symbols-outlined" style={{fontSize: '16px'}}>error</span> {errors.title}</span>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="category">Category</label>
        <select 
          id="category"
          name="category"
          className={styles.select}
          value={formData.category}
          onChange={handleInputChange}
        >
          <option value="">Select a service category</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.category && <span className={styles.error}><span className="material-symbols-outlined" style={{fontSize: '16px'}}>error</span> {errors.category}</span>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="description">Project Description</label>
        <span className={styles.hint}>Provide as much detail as possible. What materials? What are the dimensions?</span>
        <textarea 
          id="description"
          name="description"
          className={styles.textarea}
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Describe the work required..."
        />
        {errors.description && <span className={styles.error}><span className="material-symbols-outlined" style={{fontSize: '16px'}}>error</span> {errors.description}</span>}
      </div>

      <div className={styles.formFooter}>
        <Link href="/" className={styles.cancelBtn}>Cancel</Link>
        <button type="button" onClick={handleNext} className={styles.nextBtn}>
          Next Step
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="animate-fade-in">
      <h2 className={styles.stepTitle}>Logistics & Budget</h2>
      
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="location">Where is the project located?</label>
        <input 
          type="text" 
          id="location"
          name="location"
          className={styles.input}
          value={formData.location}
          onChange={handleInputChange}
          placeholder="City, Neighborhood, or Zip Code"
        />
        {errors.location && <span className={styles.error}><span className="material-symbols-outlined" style={{fontSize: '16px'}}>error</span> {errors.location}</span>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="timeframe">When do you need this done?</label>
        <select 
          id="timeframe"
          name="timeframe"
          className={styles.select}
          value={formData.timeframe}
          onChange={handleInputChange}
        >
          <option value="">Select a timeframe</option>
          {TIMEFRAMES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        {errors.timeframe && <span className={styles.error}><span className="material-symbols-outlined" style={{fontSize: '16px'}}>error</span> {errors.timeframe}</span>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="budget">Estimated Budget</label>
        <span className={styles.hint}>This helps match you with the right karigars.</span>
        <input 
          type="text" 
          id="budget"
          name="budget"
          className={styles.input}
          value={formData.budget}
          onChange={handleInputChange}
          placeholder="e.g., ₹5,000 - ₹10,000 or Hourly rate"
        />
        {errors.budget && <span className={styles.error}><span className="material-symbols-outlined" style={{fontSize: '16px'}}>error</span> {errors.budget}</span>}
      </div>

      <div className={styles.formFooter}>
        <button type="button" onClick={handleBack} className={styles.backBtn}>Back</button>
        <button type="button" onClick={handleNext} className={styles.nextBtn}>
          Review
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="animate-fade-in">
      <h2 className={styles.stepTitle}>Review & Post</h2>
      
      <div className={styles.summaryBlock}>
        <div className={styles.summaryLabel}>Project</div>
        <div className={styles.summaryValue}>{formData.title}</div>
      </div>
      
      <div className={styles.summaryBlock}>
        <div className={styles.summaryLabel}>Category</div>
        <div className={styles.summaryValue}>{formData.category}</div>
      </div>
      
      <div className={styles.summaryBlock}>
        <div className={styles.summaryLabel}>Description</div>
        <div className={styles.summaryValue} style={{ fontWeight: 'normal', whiteSpace: 'pre-wrap' }}>{formData.description}</div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div className={styles.summaryBlock}>
          <div className={styles.summaryLabel}>Location</div>
          <div className={styles.summaryValue}>{formData.location}</div>
        </div>
        <div className={styles.summaryBlock}>
          <div className={styles.summaryLabel}>Timeframe</div>
          <div className={styles.summaryValue}>{formData.timeframe}</div>
        </div>
      </div>

      <div className={styles.summaryBlock} style={{ marginBottom: '2rem' }}>
        <div className={styles.summaryLabel}>Budget</div>
        <div className={styles.summaryValue}>{formData.budget}</div>
      </div>

      <div className={styles.formFooter}>
        <button type="button" onClick={handleBack} className={styles.backBtn}>Edit Details</button>
        <button type="button" onClick={handleSubmit} className={styles.submitBtn}>
          Post Job Now
          <span className="material-symbols-outlined">send</span>
        </button>
      </div>
      
      <div className={styles.trustFooter}>
        <span className="material-symbols-outlined">verified_user</span>
        Your contact info is secure and only shared with karigars you select.
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className={`animate-fade-in ${styles.successState}`}>
      <div className={styles.successIcon}>
        <span className="material-symbols-outlined" style={{ fontSize: '40px' }}>check_circle</span>
      </div>
      <h2 className={styles.title} style={{ marginBottom: '1rem' }}>Job Posted Successfully!</h2>
      <p className={styles.subtitle} style={{ marginBottom: '2.5rem' }}>
        Your project "{formData.title}" is now live. Verified karigars in your area will review it and send you quotes shortly.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <Link href="/" className={styles.backBtn} style={{ border: '1px solid var(--color-outline)' }}>
          Go to Home
        </Link>
        <Link href="/find" className={styles.nextBtn}>
          Browse Karigars
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>Post a Job</h1>
          <p className={styles.subtitle}>Connect directly with verified local tradespeople.</p>
        </div>

        <div className={styles.content}>
          <div className={styles.formContainer}>
            
            {!isSubmitted && (
              <div className={styles.stepper}>
                <div className={styles.stepWrapper}>
                  <div className={`${styles.stepCircle} ${step >= 1 ? (step > 1 ? styles.completed : styles.active) : styles.pending}`}>
                    {step > 1 ? <span className="material-symbols-outlined">check</span> : '1'}
                  </div>
                  <span className={styles.stepLabel}>Details</span>
                </div>
                
                <div className={`${styles.stepLine} ${step >= 2 ? styles.active : ''}`}></div>
                
                <div className={styles.stepWrapper}>
                  <div className={`${styles.stepCircle} ${step >= 2 ? (step > 2 ? styles.completed : styles.active) : styles.pending}`}>
                    {step > 2 ? <span className="material-symbols-outlined">check</span> : '2'}
                  </div>
                  <span className={styles.stepLabel}>Logistics</span>
                </div>
                
                <div className={`${styles.stepLine} ${step >= 3 ? styles.active : ''}`}></div>
                
                <div className={styles.stepWrapper}>
                  <div className={`${styles.stepCircle} ${step >= 3 ? styles.active : styles.pending}`}>
                    3
                  </div>
                  <span className={styles.stepLabel}>Review</span>
                </div>
              </div>
            )}

            <div className={styles.formBox}>
              {isSubmitted ? renderSuccess() : 
               step === 1 ? renderStep1() : 
               step === 2 ? renderStep2() : 
               renderStep3()}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
