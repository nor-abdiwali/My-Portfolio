import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Save } from 'lucide-react';

const AboutSettings = () => {
    const [formData, setFormData] = useState({
        description: '',
        image: null
    });
    const [currentImage, setCurrentImage] = useState('');
    const [saving, setSaving] = useState(false);

    const fetchAbout = async () => {
        try {
            const res = await axios.get('https://portfolio-db-nu.vercel.app/api/about');
            if (res.data && Object.keys(res.data).length > 0) {
                setFormData({
                    description: res.data.description || '',
                    image: null
                });
                setCurrentImage(res.data.imageUrl || '');
            } else {
                setFormData({ description: '', image: null });
                setCurrentImage('');
            }
        } catch (error) {
            console.error('Error fetching about data:', error);
        }
    };

    useEffect(() => {
        fetchAbout();
    }, []);

    const handleInputChange = (e) => {
        if (e.target.name === 'image') {
            setFormData({ ...formData, image: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        const data = new FormData();
        data.append('description', formData.description);
        if (formData.image) data.append('image', formData.image);

        try {
            const res = await axios.post('https://portfolio-db-nu.vercel.app/api/about', data, { headers: { 'Content-Type': 'multipart/form-data' } });
            setCurrentImage(res.data.imageUrl);
            alert('About settings saved and updated successfully!');
        } catch (error) {
            console.error('Error saving about data:', error);
            alert('Failed to save settings.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to clear the About settings? This will delete the data and image.')) {
            try {
                await axios.delete('https://portfolio-db-nu.vercel.app/api/about');
                alert('About settings cleared!');
                fetchAbout();
            } catch (error) {
                console.error('Error deleting about data:', error);
                alert('Failed to delete settings.');
            }
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>About Page Settings</h1>
                <button className="btn" style={{ background: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handleDelete}>
                    <Trash2 size={16} /> Clear All
                </button>
            </div>

            <div className="card" style={{ maxWidth: '800px' }}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>About Me Description</label>
                        <textarea name="description" value={formData.description} onChange={handleInputChange} required rows="6" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box', fontFamily: 'inherit' }}></textarea>
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>About Image</label>
                        {currentImage && <img src={currentImage} alt="Current about" style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem', display: 'block' }} />}
                        <input type="file" name="image" onChange={handleInputChange} accept="image/*" />
                        <small style={{ display: 'block', color: 'gray', marginTop: '0.25rem' }}>Upload a new image to replace the current one.</small>
                    </div>
                    <button type="submit" className="btn" disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Save size={18} /> {saving ? 'Saving...' : 'Save and Update'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AboutSettings;
