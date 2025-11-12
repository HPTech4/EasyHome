import React, { useState } from 'react';

const TenantMessages = ({ messages = [], user, onSend }) => {
    const [selected, setSelected] = useState(messages && messages.length ? messages[0].id : null);
    const [text, setText] = useState('');

    const threads = messages || [];
    const thread = threads.find(t => t.id === selected) || threads[0] || null;

    function handleSend() {
        if (!text) return;
        if (onSend) onSend(thread?.id, thread?.participants?.find(p=>p!==user?.email) || 'landlord@example.com', text);
        setText('');
    }

    return (
        <section style={{ display: 'flex', gap: 12 }}>
            <aside style={{ width: 240 }}>
                <h4>Threads</h4>
                {threads.length === 0 && <p>No threads</p>}
                {threads.map(t => (
                    <div key={t.id} className="card" style={{ padding: 8, marginBottom: 8, cursor: 'pointer', background: t.id === selected ? '#eef2ff' : undefined }} onClick={() => setSelected(t.id)}>
                        <div style={{ fontWeight: 600 }}>{t.participants?.filter(p=>p!==user?.email).join(', ') || 'Conversation'}</div>
                        <div style={{ fontSize: 12 }}>{t.messages?.slice(-1)[0]?.text?.slice(0, 60)}</div>
                    </div>
                ))}
            </aside>

            <div style={{ flex: 1 }}>
                <h4>Conversation</h4>
                {!thread && <p>Select a thread or start a new message.</p>}
                {thread && (
                    <div>
                        <div style={{ maxHeight: 320, overflow: 'auto', border: '1px solid #e5e7eb', padding: 8, borderRadius: 6, marginBottom: 8 }}>
                            {thread.messages.map(m => (
                                <div key={m.id} style={{ marginBottom: 6 }}>
                                    <small style={{ color: '#374151' }}>{m.from === user?.email ? 'You' : m.from} · {new Date(m.date).toLocaleString()}</small>
                                    <div>{m.text}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', gap: 8 }}>
                            <input className="form-input" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Write a message" />
                            <button className="btn" onClick={handleSend}>Send</button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default TenantMessages;
