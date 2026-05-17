import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import { karigars } from '../../../data/karigars';
import styles from './page.module.css';

// In a real app, this would be an API call
function getKarigar(id) {
  return karigars.find(k => k.id === id);
}

// Generate static params for all karigars to prerender the pages
export function generateStaticParams() {
  return karigars.map((karigar) => ({
    id: karigar.id,
  }));
}

export default async function KarigarProfile({ params }) {
  // Await the params object before accessing properties in Next.js 15
  const resolvedParams = await params;
  const karigar = getKarigar(resolvedParams.id);

  if (!karigar) {
    notFound();
  }

  // Portfolio images mapping based on category (mock data)
  const portfolioImages = {
    Carpentry: [
      { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDg4pabY0FyNDnvoTvjCtkg2sJwq0tbddfxwv9HO_wGpasYsQ7I2bF55C2VAZREg8R7tfIlU2gvcnk9C7OGepvHFXi8tTZryPTTo_7b0Jc41ukEmYKEcz2sTcFjaE6Z_BwtLsC9S1yz6dXMbp2WQeBic2byMf5r1d3d_DprbNiCR373jmwzcVIA8ddvG982Zyyk3kKD5gSJnlhUrhWb7e3asvAw6nJZt48TOKhC7NsOPnsBFqJPPEGPVv4UJKCrCajYDqIX2mZq5cBc", caption: "Walnut Live Edge Table" },
      { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuABEQRNcTTe4mDgkk5hCCTng1s0phX2ydxE0dmhk2rTonOvFGPMqmJ5eYNX88M0_0n5A8As_SqX_lEbZmtDgzAY7hJSvBVtwmlo5YG-60yYjyhEDUUsQ0kFF2G6oMTlgvwBHsFBGmlfNNH9FI9QbK9sAsWgWTo1eG5axGl4E5bgs_q0mvxhitJB5q-8lYSBPj14-4ni5BJictfK0vGz3-m3gaqg_FSRPe1-Q4sLaP8CgJVlRYMJIRjfoR1qh_o2phP1OzjQ6quYtg_Z", caption: "Handcrafted Chair" },
      { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDg4pabY0FyNDnvoTvjCtkg2sJwq0tbddfxwv9HO_wGpasYsQ7I2bF55C2VAZREg8R7tfIlU2gvcnk9C7OGepvHFXi8tTZryPTTo_7b0Jc41ukEmYKEcz2sTcFjaE6Z_BwtLsC9S1yz6dXMbp2WQeBic2byMf5r1d3d_DprbNiCR373jmwzcVIA8ddvG982Zyyk3kKD5gSJnlhUrhWb7e3asvAw6nJZt48TOKhC7NsOPnsBFqJPPEGPVv4UJKCrCajYDqIX2mZq5cBc", caption: "Custom Cabinetry" }
    ],
    Laborer: [
      { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhswOe9pZr---NJ4Jl7b49t7RBK4Cue7rFFUMdGzIEfAfJi-nefJuRjFRcx1EjdW4E2qj7SBGWn1eTU4v0OoSkai-ehJazNAkqKoixxyCTnKPlRuG1z2c1NmrQkBeGX1D6BIvhPryDs2xbcyRDA0m8BP59OV1dUZJZSAA4WQsWSnLY8_YJorPh_t50TlBcK7dpF28UB6AdrNPR-PFGaMOTeBdqwxubdCiGK_T1H_efs2T49IiiQ9PK6H_SYqXDuBwVzJzfofYvEool", caption: "Site Preparation" }
    ],
    Electrical: [
      { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjdTVp7WWuEmQAkH-clwkR3BDKAOxnFfakIve3RtW_wk-J8Ep_7Nljccv8QS7si9I5ph8IWPo7hJXaxGnYlsPSZ9DruQguKfZkL4Ycwq87LHlimGlhtf_tgke_FQMBiW6H4-RMVZjIWeyvb7NE9lghywA59Phsz6AFlzYJwrwWgM8XdRa_IJulkSDuWN-zKC6LQFefumU7l1Dg47-svT-_ocSSJNkZV6lga3xDWcpBXyjMoAqua9EaUv9ezYD55GfhO5LpFLi3urZl", caption: "Modern Panel Installation" }
    ],
    Plumbing: [
      { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDj6hNNAZYbUnVXSq7wEZRQ4qPVfXrTJC_hvGPs7BMAn0uXqCKKEaJH6oZWHUOyRIk9hV2vgZHTeOKLkzjH_ZJtIaTlJO6MO9J0ixtIeT-Eo9AbY5v9k0v2SEkrGykkCcYUeiriXvgcMgJ1d61bzT5XwP_wHnvUXg7SZKbFd7G0KLawJUMNwv5QpWCa-3vAKBwDRA3Cnt6w5l3bXUxJ31pPoewmNpyq5aal-DUnkyqSE-i2ZL0wo2h7DwP1iz-V5kQYL3qkM2ZZtIl-", caption: "Premium Bathroom Fixtures" }
    ]
  };

  const images = portfolioImages[karigar.category] || portfolioImages.Carpentry;

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Profile Header */}
        <div className={styles.header}>
          <div className={styles.headerContainer}>
            <div className={styles.profileInfo}>
              <div className={styles.avatarContainer}>
                <img src={karigar.image} alt={karigar.name} className={styles.avatar} />
                {karigar.verified && (
                  <div className={styles.verifiedBadge}>
                    <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>verified</span>
                    Verified
                  </div>
                )}
              </div>
              
              <div className={styles.details}>
                <h1 className={styles.name}>{karigar.name}</h1>
                <div className={styles.meta}>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>location_on</span>
                  {karigar.location}
                  <span className={styles.bullet}>•</span>
                  {karigar.specialty}
                </div>
                
                <div className={styles.tags}>
                  <span className={styles.tag}>{karigar.category}</span>
                  {karigar.services.slice(0, 2).map((s, i) => (
                    <span key={i} className={styles.tag}>{s.name}</span>
                  ))}
                </div>

                <div className={styles.ratingRow}>
                  <div className={styles.stars}>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: i < Math.floor(karigar.rating) ? "'FILL' 1" : "'FILL' 0", fontSize: '20px' }}>star</span>
                    ))}
                  </div>
                  <span className={styles.ratingText}>{karigar.rating.toFixed(1)}</span>
                  <span className={styles.reviewsText}>({karigar.reviews} Reviews)</span>
                </div>
              </div>
            </div>

            <Link href={`/post-job?karigar=${karigar.id}`} className={styles.hireBtn}>
              <span className="material-symbols-outlined">handyman</span>
              Hire Me
            </Link>
          </div>
        </div>

        {/* Content Area */}
        <div className={styles.content}>
          {/* Left Column (Story & Services) */}
          <div className={styles.leftColumn}>
            <div className={styles.sectionBox}>
              <h2 className={styles.sectionTitle}>The Story</h2>
              <p className={styles.storyQuote}>
                <span className={styles.quoteIcon}>"</span>
                {karigar.story}
              </p>
            </div>

            <div className={styles.sectionBox}>
              <h2 className={styles.sectionTitle}>Services</h2>
              <div className={styles.serviceList}>
                {karigar.services.map((service, idx) => (
                  <div key={idx} className={styles.serviceItem}>
                    <div className={styles.serviceIconWrapper}>
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {karigar.category === 'Carpentry' ? 'chair' : 
                         karigar.category === 'Laborer' ? 'construction' : 
                         karigar.category === 'Electrical' ? 'electrical_services' : 'plumbing'}
                      </span>
                    </div>
                    <div>
                      <h3 className={styles.serviceName}>{service.name}</h3>
                      <p className={styles.serviceDesc}>{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Portfolio & Reviews) */}
          <div className={styles.rightColumn}>
            <div>
              <h2 className={styles.sectionTitle}>
                Portfolio
                <button className={styles.viewAllBtn}>View All</button>
              </h2>
              <div className={styles.portfolioGrid}>
                {images.map((img, idx) => (
                  <div key={idx} className={styles.portfolioItem}>
                    <img src={img.src} alt={img.caption} className={styles.portfolioImage} />
                    <div className={styles.portfolioOverlay}>
                      <span className={styles.portfolioCaption}>{img.caption}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className={styles.sectionTitle}>Client Reviews</h2>
              <div className={styles.reviewsGrid}>
                {karigar.clientReviews.map((review, idx) => (
                  <div key={idx} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewerInitial}>
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <h3 className={styles.reviewerName}>{review.author}</h3>
                        <div className={styles.stars}>
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: i < review.rating ? "'FILL' 1" : "'FILL' 0", fontSize: '16px' }}>star</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className={styles.reviewText}>"{review.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
