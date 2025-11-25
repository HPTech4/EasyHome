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


</main>
</div>
);
};


export default Home;