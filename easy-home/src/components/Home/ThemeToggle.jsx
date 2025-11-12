import React, { useEffect, useState } from 'react';


const ThemeToggle = () => {
const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');


useEffect(() => {
const root = document.documentElement;
if (theme === 'dark') {
root.style.setProperty('--bg', '#0f172a');
root.style.setProperty('--text', '#e6edf3');
root.style.setProperty('--card', '#0b1220');
root.style.setProperty('--primary', '#FFD700');
} else {
root.style.setProperty('--bg', '#F9FAFB');
root.style.setProperty('--text', '#0f172a');
root.style.setProperty('--card', '#ffffff');
root.style.setProperty('--primary', '#111827');
}
localStorage.setItem('theme', theme);
}, [theme]);


return (
<button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
aria-label="Toggle theme"
style={{ padding: 8, borderRadius: 8, border: 'none', cursor: 'pointer', background: 'var(--card)' }}>
{theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
</button>
);
};


export default ThemeToggle;