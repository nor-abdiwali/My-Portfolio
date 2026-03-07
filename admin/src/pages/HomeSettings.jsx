import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Save } from 'lucide-react';

const HomeSettings = () => {
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        description: '',
        greeting: '',
        experienceYears: 0,
        completedProjects: 0,
        happyClients: 0,
        image: null
    });
    const [currentImage, setCurrentImage] = useState('');
    const [saving, setSaving] = useState(false);

    const fetchHome = async () => {
        try {
            const res = await axios.get('https://portfolio-db-nu.vercel.app/api/home');
            if (res.data && Object.keys(res.data).length > 0) {
                setFormData({
                    title: res.data.title || '',
                    subtitle: res.data.subtitle || '',
                    description: res.data.description || '',
                    greeting: res.data.greeting || '',
                    experienceYears: res.data.experienceYears || 0,
                    completedProjects: res.data.completedProjects || 0,
                    happyClients: res.data.happyClients || 0,
                    image: null
                });
                setCurrentImage(res.data.imageUrl || '');
            } else {
                setFormData({ title: '', subtitle: '', description: '', greeting: '', experienceYears: 0, completedProjects: 0, happyClients: 0, image: null });
                setCurrentImage('');
            }
        } catch (error) {
            console.error('Error fetching home data:', error);
        }
    };

    useEffect(() => {
        fetchHome();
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
        data.append('title', formData.title);
        data.append('subtitle', formData.subtitle);
        data.append('description', formData.description);
        data.append('greeting', formData.greeting);
        data.append('experienceYears', formData.experienceYears);
        data.append('completedProjects', formData.completedProjects);
        data.append('happyClients', formData.happyClients);
        if (formData.image) data.append('image', formData.image);

        try {
            const res = await axios.post('https://portfolio-db-nu.vercel.app/api/home', data, { headers: { 'Content-Type': 'multipart/form-data' } });
            setCurrentImage(res.data.imageUrl);
            alert('Home settings updated successfully!');
        } catch (error) {
            console.error('Error saving home data:', error);
            alert('Failed to save settings.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to clear the Home settings? This will delete the data and image.')) {
            try {
                await axios.delete('https://portfolio-db-nu.vercel.app/api/home');
                alert('Home settings cleared!');
                fetchHome();
            } catch (error) {
                console.error('Error deleting home data:', error);
                alert('Failed to delete settings.');
            }
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Home Page Settings</h1>
                <button className="btn" style={{ background: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handleDelete}>
                    <Trash2 size={16} /> Clear All
                </button>
            </div>

            <div className="card" style={{ maxWidth: '800px' }}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Greeting (e.g. "HEY! I AM")</label>
                        <input type="text" name="greeting" value={formData.greeting} onChange={handleInputChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Title (e.g. "Ahmed Nur")</label>
                        <input type="text" name="title" value={formData.title} onChange={handleInputChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Subtitle (e.g. "Front End Web Developer")</label>
                        <input type="text" name="subtitle" value={formData.subtitle} onChange={handleInputChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Years of Experience</label>
                            <input type="number" name="experienceYears" value={formData.experienceYears} onChange={handleInputChange} required min="0" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Completed Projects</label>
                            <input type="number" name="completedProjects" value={formData.completedProjects} onChange={handleInputChange} required min="0" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Happy Clients</label>
                            <input type="number" name="happyClients" value={formData.happyClients} onChange={handleInputChange} required min="0" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                        </div>
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Description</label>
                        <textarea name="description" value={formData.description} onChange={handleInputChange} required rows="4" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box', fontFamily: 'inherit' }}></textarea>
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Hero Image</label>
                        {currentImage && <img src={currentImage} alt="Current hero" style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem', display: 'block' }} />}
                        <input type="file" name="image" onChange={handleInputChange} accept="image/*" />
                        <small style={{ display: 'block', color: 'gray', marginTop: '0.25rem' }}>Upload a new image to replace the current one.</small>
                    </div>
                    <button type="submit" className="btn" disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Save size={18} /> {saving ? 'Saving...' : 'Save Settings (Update)'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default HomeSettings;
