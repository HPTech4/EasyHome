// File: src/components/Home/Testimonials.jsx
import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';


const testimonials = [
{ id: 1, name: 'Amaka', rating: 5, text: 'Great platform — found my new home in days!' },
{ id: 2, name: 'John', rating: 4, text: 'Easy to use and trustworthy listings.' },
{ id: 3, name: 'Mr. Olaoye', rating: 5, text: 'Excellent support and fast responses.' },
{ id: 4, name: 'Comr. Latest', rating: 4, text: 'A seamless renting experience.' },
{ id: 5, name: 'Boss man', rating: 5, text: 'Highly recommended!' },
];


const Testimonials = () => {
const ref = useRef(null);


// Auto-scroll horizontally for a simple carousel feel
useEffect(() => {
const el = ref.current;
if (!el) return;
let raf;
let pos = 0;
const step = () => {
pos += 0.3;
if (pos >= el.scrollWidth - el.clientWidth) pos = 0;
el.scrollLeft = pos;
raf = requestAnimationFrame(step);
};
raf = requestAnimationFrame(step);
return () => cancelAnimationFrame(raf);
}, []);


return (
<section style={{ marginTop: 28 }}>
<h3>What people say</h3>
<div ref={ref} style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '12px 0' }}>
{testimonials.map(t => (
<motion.div key={t.id} className="card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ padding: 12, minWidth: 260 }}>
<strong>{t.name}</strong>
<div style={{ color: '#F59E0B' }}>{'★'.repeat(t.rating)}</div>
<p style={{ marginTop: 8 }}>{t.text}</p>
</motion.div>
))}
</div>
</section>
);
};


export default Testimonials;