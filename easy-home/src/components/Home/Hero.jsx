import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../SearchBar';
import house1 from '../../Assets/house1.jpg';
import house2 from '../../Assets/house2.jpg';
import house3 from '../../Assets/house3.jpg';


const slides = [
{ id: 's1', img: house1, title: 'Find your next home — fast & trusted', subtitle: 'Browse verified listings, message landlords directly, and book viewings in minutes.' },
{ id: 's2', img: house2, title: 'List your property in seconds', subtitle: 'Create a listing, manage inquiries, and accept applications — all from your dashboard.' },
{ id: 's3', img: house3, title: 'Secure, transparent rentals', subtitle: 'Verified landlords and safe transactions backed by HPTech.' },
];


const Hero = ({ isMobile }) => {
const [index, setIndex] = useState(0);


useEffect(() => {
const t = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000);
return () => clearInterval(t);
}, []);


const current = slides[index];


return (
<header className="home-hero" style={{ position: 'relative', height: isMobile ? '46vh' : '62vh', overflow: 'hidden', borderBottomLeftRadius: 18, borderBottomRightRadius: 18 }}>
<AnimatePresence initial={false} mode="wait">
<motion.div key={current.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }} style={{ position: 'absolute', inset: 0, backgroundImage: `url(${current.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
</AnimatePresence>


<div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0.25))', zIndex: 1 }} />


<div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', alignItems: 'center', padding: isMobile ? 16 : 36 }}>
<div style={{ maxWidth: 1100, width: '100%' }}>
<h1 style={{ margin: 0, fontSize: isMobile ? 22 : 40, lineHeight: 1.02, color: 'white' }}>{current.title}</h1>
<p style={{ marginTop: 8, maxWidth: 720, color: 'rgba(255,255,255,0.92)' }}>{current.subtitle}</p>


<div style={{ marginTop: 15, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
<div style={{ flex: '1 1 420px', minWidth: 150 }}>
<SearchBar />
</div>


<div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 8 }}>
<a href="/register?role=landlord" className="btn" style={{ padding: '10px 14px' }}>I'm a Landlord</a>
<a href="/register?role=tenant" className="btn secondary" style={{ padding: '10px 14px' }}>I'm a Tenant</a>
</div>
</div>
</div>
</div>


{/* Controls */}
<div style={{ position: 'absolute', right: 12, bottom: 12, zIndex: 3, display: 'flex', gap: 8 }}>
<button onClick={() => setIndex(i => (i - 1 + slides.length) % slides.length)} className="btn">‹</button>
<button onClick={() => setIndex(i => (i + 1) % slides.length)} className="btn">›</button>
</div>


{/* Indicators */}
<div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: 12, zIndex: 3, display: 'flex', gap: 8 }}>
{slides.map((s, i) => (
<button key={s.id} onClick={() => setIndex(i)} aria-label={`Go to slide ${i + 1}`} style={{ width: 10, height: 10, borderRadius: 99, border: 'none', background: i === index ? '#FFD700' : 'rgba(255,255,255,0.45)' }} />
))}
</div>
</header>
);
};


export default Hero;