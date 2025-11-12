import React from 'react';

const LandlordMessages = ({ messages = [], user, sendMessage }) => {
    return (
        <section>
            <h4>Messages</h4>
            {messages.length === 0 && <p>No conversations yet</p>}
            {messages.map(t => (
                <div key={t.id} className="card" style={{ padding: 12, marginBottom: 8 }}>
                    <strong>Thread: {t.id}</strong>
                    <div style={{ maxHeight: 120, overflow: 'auto', marginTop: 8 }}>
                        {t.messages.map((m, i) => (
                            <div key={i}><small>{m.from === (user?.id||'me') ? 'You' : m.from}:</small> {m.text}</div>
                        ))}
                    </div>
                    <div style={{ marginTop: 8 }}>
                        <input placeholder="Type message" onKeyDown={e => { if (e.key === 'Enter') { sendMessage(t.id, e.target.value); e.target.value=''; } }} />
                    </div>
                </div>
            ))}
        </section>
    );
};

export default LandlordMessages;
