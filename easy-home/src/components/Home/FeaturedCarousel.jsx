import React from 'react';
import FeaturesListing from '../featuredListing'; // the existing component you provided earlier
import { motion } from 'framer-motion';


const FeaturedCarousel = ({ listings }) => {
// Wrap your existing FeaturesListing into a nicer section with animation
return (
<motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
<FeaturesListing listings={listings} />
</motion.section>
);
};


export default FeaturedCarousel;