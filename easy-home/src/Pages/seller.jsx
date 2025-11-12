import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Seller = () => {
    const [form, setForm] = useState({ title: '', price: '', location: '', imageUrl: '' });
    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handleSubmit = (e) => {
        e.preventDefault();
        // For now, just log the listing - later hook this up to your API
    console.log('New listing', form);
    toast.success('Listing submitted (demo)');
        setForm({ title: '', price: '', location: '', imageUrl: '' });
    }
    return (
        <div style={{minHeight:'70vh', display:'flex', alignItems:'center', justifyContent:'center', backgroundColor:'#f6f9fc', padding:20}}>
            <form onSubmit={handleSubmit} style={{background:'#fff', padding:24, borderRadius:12, boxShadow:'0 8px 24px rgba(0,0,0,0.06)', width:'100%', maxWidth:680}}>
                <h2 style={{marginTop:0}}>Create a Listing</h2>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
                    <div>
                        <label>Title</label>
                        <input name='title' value={form.title} onChange={handleChange} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid #e6eef8'}} />
                    </div>
                    <div>
                        <label>Price</label>
                        <input name='price' value={form.price} onChange={handleChange} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid #e6eef8'}} />
                    </div>
                    <div>
                        <label>Location</label>
                        <input name='location' value={form.location} onChange={handleChange} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid #e6eef8'}} />
                    </div>
                    <div>
                        <label>Image URL</label>
                        <input name='imageUrl' value={form.imageUrl} onChange={handleChange} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid #e6eef8'}} />
                    </div>
                </div>
                <div style={{marginTop:18, display:'flex', gap:12}}>
                    <button type='submit' style={{background:'#2b8aef', color:'#fff', padding:'10px 16px', border:'none', borderRadius:8, cursor:'pointer'}}>Submit Listing</button>
                    <button type='button' onClick={() => setForm({ title: '', price: '', location: '', imageUrl: '' })} style={{padding:'10px 16px', borderRadius:8}}>Reset</button>
                </div>
            </form>
        </div>
    )
}

export default Seller;