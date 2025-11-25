import React from 'react';
import { useLocation } from 'react-router-dom';
import FeaturesListing from '../components/featuredListing';
import IMG from '../Assets/house2.jpg';


const Listing = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const query = (params.get('query') || '').toLowerCase();

    const listingData = Array.from({ length: 24 }).map((_, i) => ({
        id: `${i + 1}`,
        title: `House ${i + 1}`,
        price: '₦350,000',
        location: i % 2 === 0 ? 'Bosso' : 'Minna',
        img: IMG,
    }));

    const filtered = query
        ? listingData.filter((l) => (l.title + ' ' + l.location).toLowerCase().includes(query))
        : listingData;

    return (
        <div className='listing container' style={{ padding: '28px 0' }}>
            {query ? <h3 style={{ marginBottom: 12 }}>Results for "{params.get('query')}"</h3> : null}
            <FeaturesListing listings={filtered} />
        </div>
    );
};

export default Listing;