import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';
import axios from 'axios';

// Simple confetti function
const triggerConfetti = () => {
    const count = 100;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio, opts) {
        const colors = ['#10b981', '#22d3ee', '#ffffff'];
        const particles = [];

        for (let i = 0; i < count * particleRatio; i++) {
            particles.push({
                color: colors[Math.floor(Math.random() * colors.length)],
                x: Math.random() * window.innerWidth,
                y: window.innerHeight * 0.7,
                vx: (Math.random() - 0.5) * 10,
                vy: -Math.random() * 15 - 5,
                life: 100
            });
        }

        return particles;
    }

    const particles = [
        ...fire(0.25, { spread: 26, startVelocity: 55 }),
        ...fire(0.2, { spread: 60 }),
        ...fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 }),
        ...fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 }),
        ...fire(0.1, { spread: 120, startVelocity: 45 })
    ];

    // Create canvas for confetti
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.3; // gravity
            p.life--;

            if (p.life > 0) {
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.life / 100;
                ctx.fillRect(p.x, p.y, 8, 8);
            }
        });

        if (particles.some(p => p.life > 0)) {
            requestAnimationFrame(animate);
        } else {
            document.body.removeChild(canvas);
        }
    }

    animate();
};

const Contact = () => {
    const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:5000'
        : 'https://portfolio-db-nu.vercel.app';

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [contactInfo, setContactInfo] = useState({
        email: 'nnuurcabdiwali@gmail.com',
        phone: '+252 61 705 5988',
        location: 'Mogadishu, Somalia'
    });

    React.useEffect(() => {
        axios.get(`${API_BASE_URL}/api/contact`)
            .then(res => {
                if (res.data && Object.keys(res.data).length > 0) {
                    setContactInfo({
                        email: res.data.email || 'nnuurcabdiwali@gmail.com',
                        phone: res.data.phone || '+252 61 705 5988',
                        location: res.data.location || 'Mogadishu, Somalia'
                    });
                }
            })
            .catch(err => console.error(err));
    }, [API_BASE_URL]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (status.message) setStatus({ type: '', message: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ type: 'error', message: 'Please fill in all fields to proceed.' });
            return;
        }

        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            await axios.post(`${API_BASE_URL}/api/messages`, formData);
            setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
            triggerConfetti();
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('Error submitting message:', error);
            const errorMsg = error.response?.data?.message || 'Oops! Something went wrong. Please try again.';
            setStatus({ type: 'error', message: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto flex flex-col items-center">
            {/* Centered Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
                    Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Me</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Let's build something <span className="text-primary">extraordinary.</span>
                    </h3>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                    </p>

                    <div className="space-y-6 pt-8">
                        <div className="flex items-center gap-4 group p-4 rounded-2xl border border-transparent transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 hover:border-emerald-400/80 hover:bg-emerald-400/5 hover:shadow-2xl hover:shadow-emerald-500/20">
                            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Email</h4>
                                <a href={`mailto:${contactInfo.email}`} className="text-xl font-medium text-white hover:text-primary transition-colors">{contactInfo.email}</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group p-4 rounded-2xl border border-transparent transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 hover:border-emerald-400/80 hover:bg-emerald-400/5 hover:shadow-2xl hover:shadow-emerald-500/20">
                            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Phone</h4>
                                <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`} className="text-xl font-medium text-white hover:text-primary transition-colors">{contactInfo.phone}</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group p-4 rounded-2xl border border-transparent transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 hover:border-emerald-400/80 hover:bg-emerald-400/5 hover:shadow-2xl hover:shadow-emerald-500/20">
                            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Location</h4>
                                <span className="text-xl font-medium text-white">{contactInfo.location}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Professional Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <motion.form
                        whileHover={{ scale: 1.01, y: -2, transition: { duration: 0.3 } }}
                        onSubmit={handleSubmit}
                        className="bg-secondary/30 p-8 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-md space-y-6 transition-all duration-300 hover:border-emerald-400/80 hover:bg-emerald-400/5 hover:shadow-emerald-500/20"
                    >
                        <AnimatePresence mode="wait">
                            {status.message && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8, y: -10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.8, y: -10 }}
                                    className={`p-4 rounded-xl text-sm font-medium flex items-center gap-3 ${status.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}
                                >
                                    {status.type === 'success' && (
                                        <motion.div
                                            initial={{ scale: 0, rotate: -180 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                                            className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0"
                                        >
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <motion.path
                                                    initial={{ pathLength: 0 }}
                                                    animate={{ pathLength: 1 }}
                                                    transition={{ duration: 0.5, delay: 0.3 }}
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="3"
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                        </motion.div>
                                    )}
                                    {status.type === 'error' && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0"
                                        >
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </motion.div>
                                    )}
                                    <span>{status.message}</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-dark/50 border border-slate-800 rounded-xl p-4 text-white focus:border-primary outline-none transition-all placeholder:text-slate-700"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-dark/50 border border-slate-800 rounded-xl p-4 text-white focus:border-primary outline-none transition-all placeholder:text-slate-700"
                                placeholder="Your Email"

                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">Your Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="4"
                                className="w-full bg-dark/50 border border-slate-800 rounded-xl p-4 text-white focus:border-primary outline-none transition-all placeholder:text-slate-700 resize-none"
                                placeholder="Briefly describe your project..."
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-primary hover:bg-emerald-600 text-white font-black py-4 rounded-xl shadow-xl shadow-primary/20 transition-all duration-300 uppercase tracking-widest text-sm flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Sending...
                                </>
                            ) : 'Send Message'}
                        </button>
                    </motion.form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
