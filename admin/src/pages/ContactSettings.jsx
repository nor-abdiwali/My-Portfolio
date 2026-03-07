import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Save } from 'lucide-react';

const ContactSettings = () => {
    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        location: ''
    });
    const [saving, setSaving] = useState(false);

    const fetchContact = async () => {
        try {
            const res = await axios.get('https://portfolio-db-nu.vercel.app/api/contact');
            if (res.data && Object.keys(res.data).length > 0) {
                setFormData({
                    email: res.data.email || '',
                    phone: res.data.phone || '',
                    location: res.data.location || ''
                });
            } else {
                setFormData({ email: '', phone: '', location: '' });
            }
        } catch (error) {
            console.error('Error fetching contact data:', error);
        }
    };

    useEffect(() => {
        fetchContact();
    }, []);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axios.post('https://portfolio-db-nu.vercel.app/api/contact', formData);
            alert('Contact settings updated successfully!');
        } catch (error) {
            console.error('Error saving contact data:', error);
            alert('Failed to save settings.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to clear the Contact settings?')) {
            try {
                await axios.delete('https://portfolio-db-nu.vercel.app/api/contact');
                alert('Contact settings cleared!');
                fetchContact();
            } catch (error) {
                console.error('Error deleting contact data:', error);
                alert('Failed to delete settings.');
            }
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Contact Page Settings</h1>
                <button className="btn" style={{ background: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handleDelete}>
                    <Trash2 size={16} /> Clear All
                </button>
            </div>

            <div className="card" style={{ maxWidth: '800px' }}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number</label>
                        <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Location Address</label>
                        <input type="text" name="location" value={formData.location} onChange={handleInputChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                    </div>
                    <button type="submit" className="btn" disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Save size={18} /> {saving ? 'Saving...' : 'Save and Update'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ContactSettings;
