import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit, Plus } from 'lucide-react';

const Testimonials = () => {
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        text: '',
        image: null
    });

    const fetchTestimonials = async () => {
        try {
            const res = await axios.get('https://portfolio-db-nu.vercel.app/api/testimonials');
            setTestimonials(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching testimonials:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTestimonials();
    }, []);

    const handleInputChange = (e) => {
        if (e.target.name === 'image') {
            setFormData({ ...formData, image: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleEdit = (testimonial) => {
        setFormData({
            name: testimonial.name,
            role: testimonial.role,
            text: testimonial.text,
            image: null
        });
        setEditId(testimonial._id);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        const data = new FormData();
        data.append('name', formData.name);
        data.append('role', formData.role);
        data.append('text', formData.text);
        if (formData.image) data.append('image', formData.image);

        try {
            if (isEditing) {
                await axios.patch(`https://portfolio-db-nu.vercel.app/api/testimonials/${editId}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
                alert('Testimonial updated successfully!');
            } else {
                await axios.post('https://portfolio-db-nu.vercel.app/api/testimonials', data, { headers: { 'Content-Type': 'multipart/form-data' } });
                alert('Testimonial added successfully!');
            }
            setShowModal(false);
            setIsEditing(false);
            setEditId(null);
            setFormData({ name: '', role: '', text: '', image: null });
            fetchTestimonials();
        } catch (error) {
            console.error('Error saving testimonial:', error);
            alert('Error saving testimonial');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this testimonial?')) {
            try {
                await axios.delete(`https://portfolio-db-nu.vercel.app/api/testimonials/${id}`);
                fetchTestimonials();
            } catch (error) {
                console.error('Error deleting testimonial:', error);
            }
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Testimonials</h1>
                <button className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => {
                    setFormData({ name: '', role: '', text: '', image: null });
                    setIsEditing(false);
                    setShowModal(true);
                }}>
                    <Plus size={16} /> Add Testimonial
                </button>
            </div>

            <div className="card table-container">
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Role</th>
                                <th>Text</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {testimonials.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No testimonials found.</td>
                                </tr>
                            ) : (
                                testimonials.map(item => (
                                    <tr key={item._id}>
                                        <td><img src={item.imageUrl} alt={item.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} /></td>
                                        <td style={{ fontWeight: '500' }}>{item.name}</td>
                                        <td>{item.role}</td>
                                        <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.text}</td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button style={{ background: 'none', border: 'none', color: 'var(--primary-color)', cursor: 'pointer' }} onClick={() => handleEdit(item)}>
                                                    <Edit size={18} />
                                                </button>
                                                <button style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }} onClick={() => handleDelete(item._id)}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
                    <div className="card" style={{ width: '100%', maxWidth: '500px', margin: '0 1rem' }}>
                        <h2 style={{ marginBottom: '1rem' }}>{isEditing ? 'Edit Testimonial' : 'Add New Testimonial'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Role/Company</label>
                                <input type="text" name="role" value={formData.role} onChange={handleInputChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Testimonial Text</label>
                                <textarea name="text" value={formData.text} onChange={handleInputChange} required rows="3" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box', fontFamily: 'inherit' }}></textarea>
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Image {isEditing && '(Leave blank to keep current)'}</label>
                                <input type="file" name="image" onChange={handleInputChange} required={!isEditing} accept="image/*" />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button type="button" onClick={() => setShowModal(false)} disabled={saving} style={{ padding: '0.5rem 1rem', border: '1px solid #d1d5db', background: 'white', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                                <button type="submit" className="btn" disabled={saving}>{saving ? 'Saving...' : (isEditing ? 'Update' : 'Save')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Testimonials;
