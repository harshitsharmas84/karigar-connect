import Link from 'next/link';
import styles from './KarigarCard.module.css';

export default function KarigarCard({ karigar }) {
  return (
    <Link href={`/karigar/${karigar.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <img 
          src={karigar.image} 
          alt={karigar.name} 
          className={styles.image}
        />
        {karigar.verified && (
          <div className={styles.verifiedBadge}>
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>verified</span>
            Verified
          </div>
        )}
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.name}>{karigar.name}</h3>
          <div className={styles.rating}>
            <span className={`material-symbols-outlined ${styles.star}`} style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            {karigar.rating.toFixed(1)}
          </div>
        </div>
        
        <div className={styles.specialty}>{karigar.specialty}</div>
        
        <p className={styles.description}>{karigar.description}</p>
        
        <div className={styles.footer}>
          <div className={styles.location}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>location_on</span>
            {karigar.location}
          </div>
          <div className={styles.reviews}>
            {karigar.reviews} Reviews
          </div>
        </div>
      </div>
    </Link>
  );
}
