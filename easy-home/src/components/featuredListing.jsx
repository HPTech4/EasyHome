import React, { useEffect, useState } from 'react';
import IMG from '../Assets/house7.jpg';
import ileIgbe from '../Assets/house.png';
import ile from '../Assets/house5.jpg';
import { Link } from 'react-router-dom';


const FeaturesListing = ({ listings: propListings }) => {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    const defaultListings = [
        { id: '1', title: 'Cozy 1-bedroom', price: '₦350,000', location: 'Bosso', img: IMG },
        { id: '2', title: 'Modern Apartment', price: '₦450,000', location: 'GRA', img: ileIgbe },
        { id: '3', title: 'Spacious Duplex', price: '₦1,200,000', location: 'Maiduguri', img: ile },
        { id: '4', title: 'Studio Flat', price: '₦200,000', location: 'Bosso', img: IMG }
    ];


    const listings = propListings && propListings.length ? propListings : defaultListings;
    return (
    <div className="container" style={{ padding: isMobile ? '25px 0' : '36px 0' }}>
        <h2 style={{ fontSize: isMobile ? '22px' : '28px', fontWeight: 700, marginBottom: 18, textAlign: isMobile ? 'center' : 'left' }}>Featured Listings</h2>
        <div className="listing-grid" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)', gap: 16 }}>
            {listings.map((listing, index) => (
                <div key={listing.id || index} className="listing-card card" style={{ borderRadius: 12, overflow: 'hidden' }}>
                    <img src={listing.img} alt={listing.title} loading="lazy" style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                    <div className="card-body" style={{ padding: 12 }}>
                        <h3 style={{ fontSize: 16, margin: '0 0 6px' }}>{listing.title}</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <p style={{ margin: 0, fontWeight: 700, color: 'var(--primary)' }}>{listing.price}</p>
                            <p style={{ margin: 0 }} className="muted">{listing.location}</p>
                        </div>
                        <div style={{ marginTop: 10 }}>
                            <Link to={`/details/${listing.id || index}`} className="btn">View details</Link>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
};


export default FeaturesListing;