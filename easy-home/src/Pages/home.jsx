import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Hero from '../components/Home/Hero';
import FeaturedCarousel from '../components/Home/FeaturedCarousel';
import HowItWorks from '../components/Home/HowItWorks';
import Benefits from '../components/Home/Benefits';
import Testimonials from '../components/Home/Testimonials';
import Categories from '../components/Home/Categories';
import ThemeToggle from '../components/Home/ThemeToggle';


const Home = () => {
const [isMobile, setIsMobile] = useState(false);


useEffect(() => {
const handleResize = () => setIsMobile(window.innerWidth <= 768);
handleResize();
window.addEventListener('resize', handleResize);
return () => window.removeEventListener('resize', handleResize);
}, []);


const howItWorks = [
{ id: 1, title: 'Sign Up', description: 'Create an account to get started' },
{ id: 2, title: 'Find a Home', description: 'Browse listings that match your needs' },
{ id: 3, title: 'Book & Move', description: 'Schedule a visit and secure your new place' },
];


return (
<div style={{ backgroundColor: 'var(--bg, #F9FAFB)', minHeight: '100vh' }}>
<Helmet>
<title>EasyHome — Find & Manage Rentals</title>
<meta name="description" content="EasyHome — Browse verified properties, message landlords directly, and manage rentals from your dashboard." />
</Helmet>



<Hero isMobile={isMobile} />


<main style={{ maxWidth: 1200, margin: '0 auto', padding: isMobile ? 12 : 24 }}>
{/* Featured Listings (carousel) */}
<section aria-label="Featured listings" style={{ marginTop: 18 }}>
<FeaturedCarousel />
<div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
<a href="/listings" className="btn" style={{ padding: '8px 12px' }}>View all listings</a>
</div>
</section>


{/* Benefits */}
<Benefits />


{/* How it works */}
<HowItWorks steps={howItWorks} />


{/* Property categories (mini horizontal carousel) */}
<Categories />


{/* Testimonials (carousel) */}
<Testimonials />


{/* Newsletter CTA */}
<section style={{ marginTop: 28, padding: 18, background: '#111827', color: '#fff', borderRadius: 12, display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
<div>
<h3 style={{ margin: 0 }}>Stay notified for new listings</h3>
<p style={{ margin: 0, opacity: 0.9 }}>Subscribe to receive top-matched listings to your inbox.</p>
</div>
<form onSubmit={(e) => { e.preventDefault(); alert('Subscribed (demo)'); }} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
<input placeholder="Your email" type="email" required style={{ padding: '10px 12px', borderRadius: 8, border: 'none', minWidth: 220 }} />
<button className="btn" type="submit">Subscribe</button>
</form>
</section>


</main>
</div>
);
};


export default Home;