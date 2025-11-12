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
        </footer>
    );
}

export default Footer;