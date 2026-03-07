import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit, Plus } from 'lucide-react';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        projectLink: '',
        githubLink: '',
        category: 'Web',
        technologies: '',
        image: null
    });

    const fetchProjects = async () => {
        try {
            const res = await axios.get('https://portfolio-db-nu.vercel.app/api/projects');
            setProjects(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching projects:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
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
        console.log("Submitting project content...", formData);

        setSaving(true);
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('projectLink', formData.projectLink);
        data.append('githubLink', formData.githubLink);
        data.append('category', formData.category);

        // Convert comma-separated string to array for backend
        const techArray = formData.technologies.split(',').map(t => t.trim()).filter(t => t !== '');
        data.append('technologies', JSON.stringify(techArray));

        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (isEditing) {
                console.log(`Patching project ${editId} at localhost:5000...`);
                const response = await axios.patch(`https://portfolio-db-nu.vercel.app/api/projects/${editId}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                console.log("Update response:", response.data);
                alert('Project updated successfully!');
            } else {
                console.log("Creating new project at localhost:5000...");
                await axios.post('https://portfolio-db-nu.vercel.app/api/projects', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert('Project created successfully!');
            }
            setShowModal(false);
            setIsEditing(false);
            setEditId(null);
            setFormData({ title: '', description: '', projectLink: '', githubLink: '', category: 'Web', technologies: '', image: null });
            fetchProjects();
        } catch (error) {
            console.error('Error saving project:', error);
            alert(`Error: ${error.response?.data?.message || error.message}`);
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (project) => {
        setFormData({
            title: project.title,
            description: project.description,
            projectLink: project.projectLink || '',
            githubLink: project.githubLink || '',
            category: project.category || 'Web',
            technologies: project.technologies ? project.technologies.join(', ') : '',
            image: null
        });
        setEditId(project._id);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleAddClick = () => {
        setFormData({ title: '', description: '', projectLink: '', githubLink: '', category: 'Web', technologies: '', image: null });
        setIsEditing(false);
        setEditId(null);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await axios.delete(`https://portfolio-db-nu.vercel.app/api/projects/${id}`);
                fetchProjects();
            } catch (error) {
                console.error('Error deleting project:', error);
            }
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Projects</h1>
                <button className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handleAddClick}>
                    <Plus size={16} /> Add Project
                </button>
            </div>

            <div className="card table-container">
                {loading ? (
                    <p>Loading projects...</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Live Demo</th>
                                <th>GitHub</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No projects found. Add one!</td>
                                </tr>
                            ) : (
                                projects.map(project => (
                                    <tr key={project._id}>
                                        <td>
                                            <img src={project.imageUrl} alt={project.title} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                                        </td>
                                        <td style={{ fontWeight: '500' }}>{project.title}</td>
                                        <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{project.description}</td>
                                        <td>{project.projectLink ? <a href={project.projectLink} target="_blank" rel="noreferrer" style={{ color: 'var(--primary-color)' }}>Demo</a> : '-'}</td>
                                        <td>{project.githubLink ? <a href={project.githubLink} target="_blank" rel="noreferrer" style={{ color: '#aaa' }}>Repo</a> : '-'}</td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button style={{ background: 'none', border: 'none', color: 'var(--primary-color)', cursor: 'pointer' }} onClick={() => handleEdit(project)}>
                                                    <Edit size={18} />
                                                </button>
                                                <button style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }} onClick={() => handleDelete(project._id)}>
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
                /* Backdrop — click outside to close */
                <div
                    onClick={(e) => { if (e.target === e.currentTarget && !saving) setShowModal(false); }}
                    style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(3,7,18,0.75)',
                        backdropFilter: 'blur(6px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        zIndex: 100, padding: '1rem',
                    }}
                >
                    {/* Modal box — scrollable so Save is always visible */}
                    <div style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '20px',
                        width: '100%', maxWidth: '520px',
                        maxHeight: '90vh',
                        display: 'flex', flexDirection: 'column',
                        overflow: 'hidden',
                    }}>
                        {/* Modal header — fixed, never scrolls away */}
                        <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '1.25rem 1.5rem',
                            borderBottom: '1px solid var(--border)',
                            flexShrink: 0,
                        }}>
                            <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700 }}>
                                {isEditing ? '✏️ Edit Project' : '➕ Add New Project'}
                            </h2>
                            <button
                                onClick={() => !saving && setShowModal(false)}
                                style={{
                                    background: 'var(--surface2)', border: 'none', color: 'var(--text-muted)',
                                    width: '32px', height: '32px', borderRadius: '8px',
                                    cursor: 'pointer', fontSize: '1.1rem', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center',
                                }}
                            >✕</button>
                        </div>

                        {/* Scrollable form body */}
                        <div style={{ overflowY: 'auto', padding: '1.5rem', flex: 1 }}>
                            <form id="project-form" onSubmit={handleSubmit}>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label className="form-label">Title *</label>
                                    <input className="form-input" type="text" name="title" value={formData.title} onChange={handleInputChange} required placeholder="e.g. My Portfolio" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label className="form-label">Description *</label>
                                    <textarea className="form-input" name="description" value={formData.description} onChange={handleInputChange} required rows="3" placeholder="Brief description of the project..." style={{ resize: 'vertical', fontFamily: 'inherit' }}></textarea>
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label className="form-label">Live Demo Link (Optional)</label>
                                    <input className="form-input" type="url" name="projectLink" value={formData.projectLink || ''} onChange={handleInputChange} placeholder="https://myproject.com" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label className="form-label">GitHub Link (Optional)</label>
                                    <input className="form-input" type="url" name="githubLink" value={formData.githubLink || ''} onChange={handleInputChange} placeholder="https://github.com/user/project" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label className="form-label">Category</label>
                                    <select className="form-input" name="category" value={formData.category} onChange={handleInputChange}>
                                        <option value="Web">Web</option>
                                        <option value="Design">Design</option>
                                        <option value="Logic">Logic</option>
                                    </select>
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label className="form-label">Technologies (comma separated)</label>
                                    <input className="form-input" type="text" name="technologies" value={formData.technologies} onChange={handleInputChange} placeholder="React, Node.js, Express..." />
                                </div>
                                <div style={{ marginBottom: '0.5rem' }}>
                                    <label className="form-label">Project Image {isEditing && '— leave blank to keep current'}</label>
                                    <input
                                        type="file" name="image" onChange={handleInputChange}
                                        required={!isEditing} accept="image/*"
                                        style={{ color: 'var(--text-subtle)', fontSize: '0.875rem', width: '100%' }}
                                    />
                                </div>
                            </form>
                        </div>

                        {/* Footer — fixed at bottom, always visible */}
                        <div style={{
                            display: 'flex', justifyContent: 'flex-end', gap: '0.75rem',
                            padding: '1rem 1.5rem',
                            borderTop: '1px solid var(--border)',
                            flexShrink: 0,
                            background: 'var(--surface)',
                        }}>
                            <button
                                type="button" onClick={() => setShowModal(false)} disabled={saving}
                                style={{
                                    padding: '0.6rem 1.25rem', border: '1px solid var(--border)',
                                    background: 'transparent', color: 'var(--text-subtle)',
                                    borderRadius: '10px', cursor: 'pointer', opacity: saving ? 0.5 : 1,
                                    fontFamily: 'inherit', fontWeight: 500,
                                }}
                            >Cancel</button>
                            <button
                                type="submit" form="project-form"
                                className="btn" disabled={saving}
                                style={{ opacity: saving ? 0.7 : 1, minWidth: '130px' }}
                            >
                                {saving ? '⏳ Saving...' : (isEditing ? '✔ Update Project' : '✚ Save Project')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;
