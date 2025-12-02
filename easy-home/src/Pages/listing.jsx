import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import FeaturesListing from '../components/featuredListing';

const Listing = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const query = (params.get('query') || '').toLowerCase();

    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch properties from backend
    useEffect(() => {
        const fetchListings = async () => {
            try {
                const res = await fetch("http://localhost:5000/property/all");
                const data = await res.json();
                setListings(data);
            } catch (err) {
                console.error("Failed to fetch listings:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchListings();
    }, []);

    // Apply search filter
    const filtered = query
        ? listings.filter((l) =>
            (l.title + ' ' + l.location).toLowerCase().includes(query)
        )
        : listings;

    if (loading) {
        return <div className="container" style={{ padding: 30 }}>Loading listings...</div>;
    }

    return (
        <div className='listing container' style={{ padding: '28px 0' }}>
            {query ? (
                <h3 style={{ marginBottom: 12 }}>
                    Results for "{params.get('query')}"
                </h3>
            ) : (
                <h3 style={{ marginBottom: 12 }}>All Properties</h3>
            )}

            <FeaturesListing listings={filtered} />
        </div>
    );
};

export default Listing;
