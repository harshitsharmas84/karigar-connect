"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            Karigar Connect
          </Link>
          
          <div className={styles.desktopNav}>
            <Link 
              href="/find" 
              className={`${styles.navLink} ${pathname === '/find' ? styles.active : ''}`}
            >
              Find a Karigar
            </Link>
            <Link 
              href="/#services" 
              className={styles.navLink}
            >
              Services
            </Link>
            <Link 
              href="/#how-it-works" 
              className={styles.navLink}
            >
              How it Works
            </Link>
          </div>

          <div className={styles.actions}>
            <Link href="/login" className={styles.authLink}>
              Log In
            </Link>
            <Link href="/signup" className={styles.signUpBtn}>
              Sign Up
            </Link>
            <Link href="/post-job" className={styles.postJobBtn}>
              Post a Job
            </Link>
            <button className={styles.mobileMenuBtn}>
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>menu</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Bottom NavBar (Mobile Only) */}
      <nav className={styles.bottomNav}>
        <Link href="/find" className={`${styles.bottomNavLink} ${pathname === '/find' ? styles.active : ''}`}>
          <span className="material-symbols-outlined">search</span>
          <span className="label-sm">Explore</span>
        </Link>
        <Link href="/#services" className={styles.bottomNavLink}>
          <span className="material-symbols-outlined">handyman</span>
          <span className="label-sm">Services</span>
        </Link>
        <Link href="/login" className={styles.bottomNavLink}>
          <span className="material-symbols-outlined">work_history</span>
          <span className="label-sm">My Jobs</span>
        </Link>
        <Link href="/signup" className={styles.bottomNavLink}>
          <span className="material-symbols-outlined">person</span>
          <span className="label-sm">Profile</span>
        </Link>
      </nav>
    </>
  );
}
