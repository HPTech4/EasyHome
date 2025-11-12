import React from 'react';
import { motion } from 'framer-motion';


const categories = ['Apartment', 'Duplex', 'Single Room', 'Studio', 'Short Let', 'Self Contain'];


const Categories = () => {
return (
<section style={{ marginTop: 28 }}>
<h3>Property Categories</h3>
<div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '12px 0' }}>
{categories.map((c, i) => (
<motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} key={c} style={{ minWidth: 140, padding: 12, borderRadius: 8, background: 'var(--primary)', color: '#FFD700', textAlign: 'center' }}>
{c}
</motion.div>
))}
</div>
</section>
);
};


export default Categories;