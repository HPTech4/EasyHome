import React from 'react';
import { motion } from 'framer-motion';


const benefitsList = [
{ icon: '🔒', title: 'Secure Transactions', desc: 'Payments and contracts handled securely.' },
{ icon: '✅', title: 'Verified Listings', desc: 'We vet listings and landlords.' },
{ icon: '💬', title: 'Direct Chat', desc: 'Message landlords and tenants instantly.' },
{ icon: '⚡', title: 'Fast Support', desc: 'Quick customer support and guidance.' },
];


const Benefits = () => {
return (
<section style={{ marginTop: 28 }}>
<h2 style={{ textAlign: 'center' }}>Why Choose Us</h2>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12, marginTop: 12 }}>
{benefitsList.map((b, i) => (
<motion.div key={b.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
<div style={{ fontSize: 28 }}>{b.icon}</div>
<div>
<strong>{b.title}</strong>
<div style={{ color: '#666' }}>{b.desc}</div>
</div>
</motion.div>
))}
</div>
</section>
);
};


export default Benefits;