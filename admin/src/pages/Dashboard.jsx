import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FolderKanban, Wrench, MessageSquare, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* ─── Animated Counter ─────────────────────────────────────── */
const AnimatedNumber = ({ value }) => {
    const [display, setDisplay] = useState(0);
    useEffect(() => {
        if (value === null) return;
        let start = 0;
        const duration = 900;
        const steps = 40;
        const increment = value / steps;
        const interval = duration / steps;
        const timer = setInterval(() => {
            start += increment;
            if (start >= value) { setDisplay(value); clearInterval(timer); }
            else setDisplay(Math.floor(start));
        }, interval);
        return () => clearInterval(timer);
    }, [value]);
    if (value === null) return <span style={{ opacity: 0.3, fontSize: '1.5rem' }}>—</span>;
    return <>{display}</>;
};

/* ─── Stat Card ─────────────────────────────────────────────── */
const StatCard = ({ icon: Icon, label, count, color, bg, to, index }) => {
    const [hovered, setHovered] = React.useState(false);
    const navigate = useNavigate();
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => navigate(to)}
            style={{
                background: 'var(--surface)',
                border: `1px solid ${hovered ? color + '55' : 'var(--border)'}`,
                borderRadius: '18px',
                padding: '1.6rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.1rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.25s',
            }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
        >
            {/* Glow blob */}
            <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.12, 0.22, 0.12] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                    position: 'absolute',
                    top: '-30px', right: '-30px',
                    width: '120px', height: '120px',
                    background: color,
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                    pointerEvents: 'none',
                }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{
                    background: bg,
                    borderRadius: '12px',
                    width: '48px', height: '48px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <Icon size={22} color={color} strokeWidth={2.2} />
                </div>
                <ArrowRight size={16} color={color} style={{ opacity: 0.6, marginTop: '4px' }} />
            </div>

            <div>
                <p style={{ fontSize: '2.6rem', fontWeight: '900', color: '#fff', fontFamily: 'Poppins, sans-serif', lineHeight: 1 }}>
                    <AnimatedNumber value={count} />
                </p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginTop: '0.3rem' }}>
                    {label}
                </p>
            </div>
        </motion.div>
    );
};

/* ─── Dashboard ─────────────────────────────────────────────── */
const Dashboard = () => {
    const [stats, setStats] = useState({ projects: null, skills: null, messages: null, testimonials: null });
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('https://portfolio-db-nu.vercel.app/api/stats')
            .then(res => setStats(res.data))
            .catch(() => setError('Failed to load stats — make sure the backend is running.'));
    }, []);

    const cards = [
        { icon: FolderKanban, label: 'Total Projects', count: stats.projects, color: '#6366f1', bg: 'rgba(99,102,241,0.12)', to: '/projects' },
        { icon: Wrench, label: 'Total Skills', count: stats.skills, color: '#10b981', bg: 'rgba(16,185,129,0.12)', to: '/skills' },
        { icon: MessageSquare, label: 'Total Messages', count: stats.messages, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', to: '/messages' },
        { icon: Star, label: 'Testimonials', count: stats.testimonials, color: '#ec4899', bg: 'rgba(236,72,153,0.12)', to: '/testimonials' },
    ];

    return (
        <div>
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{ marginBottom: '2.5rem' }}
            >
                <h1 style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '2.4rem',
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.6) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    marginBottom: '0.4rem',
                }}>
                    Dashboard Overview
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Welcome back! Here's what's happening with your portfolio.
                </p>
            </motion.div>

            {/* Error */}
            {error && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        background: 'rgba(239,68,68,0.08)',
                        border: '1px solid rgba(239,68,68,0.25)',
                        color: '#f87171',
                        padding: '0.9rem 1.2rem',
                        borderRadius: '12px',
                        marginBottom: '1.5rem',
                        fontSize: '0.875rem',
                    }}
                >
                    ⚠️ {error}
                </motion.div>
            )}

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '1.25rem',
                marginBottom: '2.5rem',
            }}>
                {cards.map((card, i) => (
                    <StatCard key={card.label} {...card} index={i} />
                ))}
            </div>

            {/* Quick panel */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '18px',
                    padding: '2rem',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* decorative top accent line */}
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0,
                    height: '2px',
                    background: 'linear-gradient(90deg, #10b981, #22d3ee)',
                    borderRadius: '18px 18px 0 0',
                }} />
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    🚀 Quick Guide
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: '1.7' }}>
                    Use the <strong style={{ color: 'var(--primary)' }}>sidebar</strong> to manage all sections of your portfolio.
                    All changes are reflected <strong style={{ color: 'var(--accent)' }}>live</strong> on your frontend website.
                    Click any stat card above to jump to that section.
                </p>
            </motion.div>
        </div>
    );
};

export default Dashboard;
