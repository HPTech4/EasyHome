import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <div>
                    <h3 style={{ margin: 0, color: '#fff' }}>EasyHome</h3>
                    <p style={{ marginTop: 8, color: '#cbd5e1' }}>&copy; 2025 EasyHome. All rights reserved.</p>
                </div>
                
                <div style={{ marginLeft: 'auto' }}>
                    <p style={{ margin: 0, color: '#cbd5e1' }}>Follow us</p>
                    <div style={{ marginTop: 8 }}>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
                        <span style={{ margin: '0 8px' }}>|</span>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <span style={{ margin: '0 8px' }}>|</span>
                        <a href="mailto:contact@example.com">Contact</a>
                    </div>
                </div>
                
            </div>
            {/* Newsletter CTA 
                <section style={{ width: '75vh' ,marginTop: 28, padding: 18, background: '#111827', color: '#fff', borderRadius: 12, display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
                    <div>
                        <h3 style={{ margin: 0 }}>Stay notified for new listings</h3>
                        <p style={{ margin: 0, opacity: 0.9 }}>Subscribe to receive top-matched listings to your inbox.</p>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed (demo)'); }} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <input placeholder="Your email" type="email" required style={{ padding: '10px 12px', borderRadius: 8, border: 'none', minWidth: 220 }} />
                        <button className="btn" type="submit">Subscribe</button>
                    </form>
            </section>
            */}
        </footer>
    );
}

export default Footer;