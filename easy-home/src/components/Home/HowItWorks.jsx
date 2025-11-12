import React from 'react';
import { motion } from 'framer-motion';


const HowItWorks = ({ steps = [] }) => {
return (
<section style={{ marginTop: 28 }}>
<h2 style={{ textAlign: 'center' }}>How It Works</h2>
<div style={{ display: 'flex', gap: 16, marginTop: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
{steps.map((step, i) => (
<motion.div key={step.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} style={{ background: 'var(--card)', padding: 18, borderRadius: 10, width: 220, boxShadow: '0 6px 18px rgba(0,0,0,0.05)' }}>
<div style={{ fontSize: 28, marginBottom: 8 }}>🔹</div>
<h4 style={{ margin: '0 0 8px' }}>{step.title}</h4>
<p style={{ margin: 0, color: '#666' }}>{step.description}</p>
</motion.div>
))}
</div>
</section>
);
};


export default HowItWorks;