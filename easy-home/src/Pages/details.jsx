import React from 'react';
import { useParams } from 'react-router-dom';
import IMG from '../Assets/house2.jpg';

const Detail = () => {
    const { id } = useParams();
    const detailStyle = {
        backgroundColor: '#fafafa',
        padding: '40px 20px',
        minHeight: '60vh'
    };
    const card = {
        maxWidth: '900px',
        margin: 'auto',
        display: 'flex',
        gap: '20px',
        background: '#fff',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 6px 20px rgba(0,0,0,0.08)'
    }
    return (
        <div style={detailStyle}>
            <div style={card}>
                <div style={{flex:1}}>
                    <img src={IMG} alt='property' style={{width:'100%', height: '100%', objectFit: 'cover', borderRadius: '8px'}} />
                </div>
                <div style={{flex:1}}>
                    <h2 style={{marginTop:0}}>Beautiful family home #{id || 'N/A'}</h2>
                    <p style={{color:'#2b8aef', fontWeight:700, fontSize:18}}>₦350,000 / month</p>
                    <p style={{color:'#555'}}>Location: Bosso</p>
                    <p style={{marginTop:20, color:'#333'}}>This comfortable home features 3 bedrooms, 2 baths, a modern kitchen, and ample natural light. Perfect for families or professionals looking for a convenient, secure location.</p>
                    <div style={{marginTop:20, display:'flex', gap:10}}>
                        <button className="btn">Contact Seller</button>
                        <button className="btn secondary" style={{borderRadius:8, padding:'10px 14px'}}>Save</button>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default Detail;