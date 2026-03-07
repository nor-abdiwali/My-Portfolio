import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Messages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMessages = async () => {
        try {
            const res = await axios.get('https://portfolio-db-nu.vercel.app/api/messages');
            setMessages(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching messages:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await axios.delete(`https://portfolio-db-nu.vercel.app/api/messages/${id}`);
                fetchMessages();
            } catch (error) {
                console.error('Error deleting message:', error);
            }
        }
    };

    return (
        <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Contact Messages</h1>

            {loading ? (
                <p>Loading messages...</p>
            ) : messages.length === 0 ? (
                <div className="card"><p>No messages received yet.</p></div>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {messages.map(msg => (
                        <div key={msg._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
                                <div>
                                    <h3 style={{ fontWeight: 'bold' }}>{msg.name}</h3>
                                    <a href={`mailto:${msg.email}`} style={{ color: 'var(--primary-color)', fontSize: '0.875rem' }}>{msg.email}</a>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                                        {new Date(msg.createdAt).toLocaleString()}
                                    </span>
                                    <button onClick={() => handleDelete(msg._id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.875rem' }}>Delete</button>
                                </div>
                            </div>
                            {msg.subject && <p style={{ fontWeight: '500', fontSize: '0.875rem' }}>Subject: {msg.subject}</p>}
                            <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-color)' }}>{msg.message}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Messages;
