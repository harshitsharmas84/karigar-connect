import Link from 'next/link';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            {/* The image is loaded from an external URL based on the PRD specs */}
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg4pabY0FyNDnvoTvjCtkg2sJwq0tbddfxwv9HO_wGpasYsQ7I2bF55C2VAZREg8R7tfIlU2gvcnk9C7OGepvHFXi8tTZryPTTo_7b0Jc41ukEmYKEcz2sTcFjaE6Z_BwtLsC9S1yz6dXMbp2WQeBic2byMf5r1d3d_DprbNiCR373jmwzcVIA8ddvG982Zyyk3kKD5gSJnlhUrhWb7e3asvAw6nJZt48TOKhC7NsOPnsBFqJPPEGPVv4UJKCrCajYDqIX2mZq5cBc" 
              alt="Craftsman working" 
              className={styles.heroImage}
            />
            <div className={styles.heroOverlay}></div>
          </div>
          
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={`${styles.heroTitle} animate-fade-in-up`}>
                Expert Craftsmanship, Delivered.
              </h1>
              <p className={`${styles.heroSubtitle} animate-fade-in-up`} style={{ animationDelay: '0.1s' }}>
                Connect directly with verified local karigars, carpenters, and tradespeople for your next project. Experience the warmth of humanized commerce.
              </p>
              <div className={`${styles.heroActions} animate-fade-in-up`} style={{ animationDelay: '0.2s' }}>
                <Link href="/find" className={styles.primaryBtn}>
                  Find a Karigar
                </Link>
                <Link href="#services" className={styles.secondaryBtn}>
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="services" className={styles.servicesSection}>
          <h2 className={styles.sectionTitle}>Our Services</h2>
          
          <div className={styles.servicesGrid}>
            {/* Carpentry */}
            <Link href="/find?category=Carpentry" className={styles.serviceCard}>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuABEQRNcTTe4mDgkk5hCCTng1s0phX2ydxE0dmhk2rTonOvFGPMqmJ5eYNX88M0_0n5A8As_SqX_lEbZmtDgzAY7hJSvBVtwmlo5YG-60yYjyhEDUUsQ0kFF2G6oMTlgvwBHsFBGmlfNNH9FI9QbK9sAsWgWTo1eG5axGl4E5bgs_q0mvxhitJB5q-8lYSBPj14-4ni5BJictfK0vGz3-m3gaqg_FSRPe1-Q4sLaP8CgJVlRYMJIRjfoR1qh_o2phP1OzjQ6quYtg_Z" 
                alt="Carpentry" 
                className={styles.serviceImage}
              />
              <div className={styles.serviceHeader}>
                <div className={`${styles.serviceIcon} ${styles.iconCarpentry}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>handyman</span>
                </div>
                <h3 className={styles.serviceTitle}>Carpentry</h3>
              </div>
              <p className={styles.serviceDesc}>Custom furniture, cabinet making, and structural woodwork by master karigars who understand the soul of the timber.</p>
              <span className={styles.serviceLink}>
                Explore Carpentry <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
              </span>
            </Link>

            {/* Laborer */}
            <Link href="/find?category=Laborer" className={styles.serviceCard}>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhswOe9pZr---NJ4Jl7b49t7RBK4Cue7rFFUMdGzIEfAfJi-nefJuRjFRcx1EjdW4E2qj7SBGWn1eTU4v0OoSkai-ehJazNAkqKoixxyCTnKPlRuG1z2c1NmrQkBeGX1D6BIvhPryDs2xbcyRDA0m8BP59OV1dUZJZSAA4WQsWSnLY8_YJorPh_t50TlBcK7dpF28UB6AdrNPR-PFGaMOTeBdqwxubdCiGK_T1H_efs2T49IiiQ9PK6H_SYqXDuBwVzJzfofYvEool" 
                alt="Laborer" 
                className={styles.serviceImage}
              />
              <div className={styles.serviceHeader}>
                <div className={`${styles.serviceIcon} ${styles.iconLaborer}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>construction</span>
                </div>
                <h3 className={styles.serviceTitle}>Laborer</h3>
              </div>
              <p className={styles.serviceDesc}>General labor, site clearing, and construction support by hardworking professionals.</p>
              <span className={styles.serviceLink}>
                Explore Laborer <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
              </span>
            </Link>

            {/* Electrical */}
            <Link href="/find?category=Electrical" className={styles.serviceCard}>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjdTVp7WWuEmQAkH-clwkR3BDKAOxnFfakIve3RtW_wk-J8Ep_7Nljccv8QS7si9I5ph8IWPo7hJXaxGnYlsPSZ9DruQguKfZkL4Ycwq87LHlimGlhtf_tgke_FQMBiW6H4-RMVZjIWeyvb7NE9lghywA59Phsz6AFlzYJwrwWgM8XdRa_IJulkSDuWN-zKC6LQFefumU7l1Dg47-svT-_ocSSJNkZV6lga3xDWcpBXyjMoAqua9EaUv9ezYD55GfhO5LpFLi3urZl" 
                alt="Electrical" 
                className={styles.serviceImage}
              />
              <div className={styles.serviceHeader}>
                <div className={`${styles.serviceIcon} ${styles.iconElectrical}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>electrical_services</span>
                </div>
                <h3 className={styles.serviceTitle}>Electrical</h3>
              </div>
              <p className={styles.serviceDesc}>Safe wiring, lighting installations, and modern electrical solutions for your space.</p>
              <span className={styles.serviceLink}>
                Explore Electrical <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
              </span>
            </Link>

            {/* Plumbing */}
            <Link href="/find?category=Plumbing" className={styles.serviceCard}>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj6hNNAZYbUnVXSq7wEZRQ4qPVfXrTJC_hvGPs7BMAn0uXqCKKEaJH6oZWHUOyRIk9hV2vgZHTeOKLkzjH_ZJtIaTlJO6MO9J0ixtIeT-Eo9AbY5v9k0v2SEkrGykkCcYUeiriXvgcMgJ1d61bzT5XwP_wHnvUXg7SZKbFd7G0KLawJUMNwv5QpWCa-3vAKBwDRA3Cnt6w5l3bXUxJ31pPoewmNpyq5aal-DUnkyqSE-i2ZL0wo2h7DwP1iz-V5kQYL3qkM2ZZtIl-" 
                alt="Plumbing" 
                className={styles.serviceImage}
              />
              <div className={styles.serviceHeader}>
                <div className={`${styles.serviceIcon} ${styles.iconPlumbing}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>plumbing</span>
                </div>
                <h3 className={styles.serviceTitle}>Plumbing</h3>
              </div>
              <p className={styles.serviceDesc}>Reliable pipework, fixture installation, and urgent repairs by certified professionals.</p>
              <span className={styles.serviceLink}>
                Explore Plumbing <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
              </span>
            </Link>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className={styles.howItWorksSection}>
          <div className={styles.hiwContainer}>
            <div className={styles.hiwHeader}>
              <h2 className={styles.sectionTitle} style={{ marginBottom: '1rem' }}>How it Works</h2>
              <p className={styles.hiwSubtitle}>Getting your project started is simple and secure. We connect you directly with the makers.</p>
            </div>
            
            <div className={styles.stepsGrid}>
              <div className={styles.connectingLine}></div>
              
              {/* Step 1 */}
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <h3 className={styles.stepTitle}>Post a Job</h3>
                <p className={styles.stepDesc}>Describe your project needs, timeline, and budget. It takes just a few minutes.</p>
              </div>
              
              {/* Step 2 */}
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <h3 className={styles.stepTitle}>Get Matches</h3>
                <p className={styles.stepDesc}>Review quotes and profiles from verified, local karigars interested in your work.</p>
              </div>
              
              {/* Step 3 */}
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <h3 className={styles.stepTitle}>Hire with Trust</h3>
                <p className={styles.stepDesc}>Choose the best fit, communicate directly, and pay securely when the job is done.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
