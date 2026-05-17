"use client";
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from '../../styles/auth.module.css';

export default function SignUp() {
  const [role, setRole] = useState('customer'); // 'customer' or 'karigar'

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={`animate-fade-in ${styles.authCard}`}>
          <div className={styles.header}>
            <h1 className={styles.title}>Create an Account</h1>
            <p className={styles.subtitle}>Join the Karigar Connect community</p>
          </div>

          <div className={styles.roleToggle}>
            <div 
              className={`${styles.roleBtn} ${role === 'customer' ? styles.active : ''}`}
              onClick={() => setRole('customer')}
            >
              I want to hire
            </div>
            <div 
              className={`${styles.roleBtn} ${role === 'karigar' ? styles.active : ''}`}
              onClick={() => setRole('karigar')}
            >
              I want to work
            </div>
          </div>

          <form>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>Full Name</label>
              <input 
                type="text" 
                id="name" 
                className={styles.input} 
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email Address</label>
              <input 
                type="email" 
                id="email" 
                className={styles.input} 
                placeholder="Enter your email"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>Password</label>
              <input 
                type="password" 
                id="password" 
                className={styles.input} 
                placeholder="Create a password (min 8 chars)"
                required
              />
            </div>

            {role === 'karigar' && (
              <div className={styles.formGroup}>
                <label htmlFor="specialty" className={styles.label}>Primary Trade / Specialty</label>
                <input 
                  type="text" 
                  id="specialty" 
                  className={styles.input} 
                  placeholder="e.g. Master Carpenter, Plumber"
                  required
                />
              </div>
            )}

            <button type="button" className={styles.submitBtn}>
              Create {role === 'karigar' ? 'Karigar' : ''} Account
            </button>
          </form>

          <div className={styles.divider}>or sign up with</div>

          <button className={styles.socialBtn}>
            <img src="https://lh3.googleusercontent.com/COxitqgJr1sJnIDe8-jiKhxDx1FrYbtRHKJ9z_hELisAlapwE9LUPh6fcXIfb5vwpbMl4xl9H9TRFPc5NOO8Sb3VSgIBrfRYvW6cUA" alt="Google" className={styles.socialIcon} />
            Continue with Google
          </button>

          <div className={styles.footer}>
            Already have an account? 
            <Link href="/login" className={styles.link}>
              Log In
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
