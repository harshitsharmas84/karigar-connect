import Link from 'next/link';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from '../../styles/auth.module.css';

export default function Login() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={`animate-fade-in ${styles.authCard}`}>
          <div className={styles.header}>
            <h1 className={styles.title}>Welcome Back</h1>
            <p className={styles.subtitle}>Log in to your Karigar Connect account</p>
          </div>

          <form>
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
                placeholder="Enter your password"
                required
              />
              <Link href="#" className={styles.forgotPassword}>
                Forgot Password?
              </Link>
            </div>

            <button type="button" className={styles.submitBtn}>
              Log In
            </button>
          </form>

          <div className={styles.divider}>or log in with</div>

          <button className={styles.socialBtn}>
            <img src="https://lh3.googleusercontent.com/COxitqgJr1sJnIDe8-jiKhxDx1FrYbtRHKJ9z_hELisAlapwE9LUPh6fcXIfb5vwpbMl4xl9H9TRFPc5NOO8Sb3VSgIBrfRYvW6cUA" alt="Google" className={styles.socialIcon} />
            Continue with Google
          </button>

          <div className={styles.footer}>
            Don't have an account? 
            <Link href="/signup" className={styles.link}>
              Sign Up
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
