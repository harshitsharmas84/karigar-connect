import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>Karigar Connect</div>
            <p className={styles.description}>
              Connecting you directly with verified local karigars, carpenters, and tradespeople. Experience the warmth of humanized commerce and authentic craftsmanship.
            </p>
            <div className={styles.social}>
              <a href="#" className={styles.socialIcon} aria-label="Facebook">
                <span className="material-symbols-outlined">public</span>
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter">
                <span className="material-symbols-outlined">share</span>
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">
                <span className="material-symbols-outlined">photo_camera</span>
              </a>
            </div>
          </div>
          
          <div className={styles.column}>
            <h3>For Customers</h3>
            <div className={styles.links}>
              <Link href="/find" className={styles.link}>Find a Karigar</Link>
              <Link href="/post-job" className={styles.link}>Post a Job</Link>
              <Link href="/#how-it-works" className={styles.link}>How it Works</Link>
              <Link href="/login" className={styles.link}>Customer Login</Link>
            </div>
          </div>
          
          <div className={styles.column}>
            <h3>For Karigars</h3>
            <div className={styles.links}>
              <Link href="/signup" className={styles.link}>Join as a Karigar</Link>
              <Link href="/login" className={styles.link}>Karigar Login</Link>
              <Link href="#" className={styles.link}>Success Stories</Link>
              <Link href="#" className={styles.link}>Community Guidelines</Link>
            </div>
          </div>
          
          <div className={styles.column}>
            <h3>Support</h3>
            <div className={styles.links}>
              <Link href="#" className={styles.link}>Help Center</Link>
              <Link href="#" className={styles.link}>Trust & Safety</Link>
              <Link href="#" className={styles.link}>Contact Us</Link>
              <Link href="#" className={styles.link}>FAQs</Link>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} Karigar Connect. All rights reserved.
          </div>
          <div className={styles.legal}>
            <Link href="#" className={styles.legalLink}>Privacy Policy</Link>
            <Link href="#" className={styles.legalLink}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
