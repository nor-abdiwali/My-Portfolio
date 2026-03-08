import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FolderKanban, Wrench, MessageSquare, Star, ArrowRight, Zap, Target, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';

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
    const [recentMessages, setRecentMessages] = useState([]);
    const [error, setError] = useState(null);
    const [adminInfo, setAdminInfo] = useState(null);

    // Mock data for the AreaChart
    const chartData = [
        { name: 'Mon', visits: 40, messages: 2 },
        { name: 'Tue', visits: 55, messages: 5 },
        { name: 'Wed', visits: 48, messages: 3 },
        { name: 'Thu', visits: 70, messages: 8 },
        { name: 'Fri', visits: 85, messages: 6 },
        { name: 'Sat', visits: 60, messages: 4 },
        { name: 'Sun', visits: 75, messages: 7 },
    ];

    const categoryData = [
        { name: 'Web Dev', value: 45, color: '#6366f1' },
        { name: 'UI/UX', value: 25, color: '#10b981' },
        { name: 'Mobile', value: 20, color: '#f59e0b' },
        { name: 'Other', value: 10, color: '#ec4899' },
    ];

    const proficiencyData = [
        { name: 'React', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'Python', level: 75 },
        { name: 'Figma', level: 80 },
    ];

    useEffect(() => {
        const userInfo = localStorage.getItem('adminInfo');
        if (userInfo) {
            setAdminInfo(JSON.parse(userInfo));
        }

        axios.get('https://portfolio-db-nu.vercel.app/api/stats')
            .then(res => setStats(res.data))
            .catch(() => setError('Failed to load stats — make sure the backend is running.'));

        axios.get('https://portfolio-db-nu.vercel.app/api/messages')
            .then(res => {
                const sorted = res.data.slice(0, 4); // Get last 4 messages
                setRecentMessages(sorted);
            })
            .catch(err => console.log('Error fetching messages', err));
    }, []);

    const cards = [
        { icon: FolderKanban, label: 'Total Projects', count: stats.projects, color: '#6366f1', bg: 'rgba(99,102,241,0.12)', to: '/projects' },
        { icon: Wrench, label: 'Total Skills', count: stats.skills, color: '#10b981', bg: 'rgba(16,185,129,0.12)', to: '/skills' },
        { icon: MessageSquare, label: 'Total Messages', count: stats.messages, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', to: '/messages' },
        { icon: Star, label: 'Testimonials', count: stats.testimonials, color: '#ec4899', bg: 'rgba(236,72,153,0.12)', to: '/testimonials' },
    ];

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <div>
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}
            >
                <div>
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
                        {getGreeting()}{adminInfo ? `, ${adminInfo.name.split(' ')[0]}` : ''}! Here's what's happening with your portfolio.
                    </p>
                </div>
                {adminInfo && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="header-profile-badge"
                        style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--surface)', padding: '8px 16px', borderRadius: '40px', border: '1px solid var(--border)' }}
                    >
                        <span style={{ fontWeight: '600', fontSize: '0.95rem', color: 'var(--text)' }}>{adminInfo.name}</span>
                        <img src={adminInfo.profilePicture || '/profile.jpg'} alt="Profile" style={{ width: '45px', height: '45px', borderRadius: '50%', border: '2px solid var(--border)', objectFit: 'cover' }} />
                    </motion.div>
                )}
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

            {/* Analytics Section */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2.5rem'
            }}>
                {/* Chart Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="card"
                    style={{ minHeight: '350px', display: 'flex', flexDirection: 'column' }}
                >
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        📊 Portfolio Performance
                    </h3>
                    <div style={{ flex: 1, width: '100%', minHeight: '250px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    stroke="var(--text-muted)"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="var(--text-muted)"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip
                                    contentStyle={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: 'var(--primary)' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="visits"
                                    stroke="var(--primary)"
                                    fillOpacity={1}
                                    fill="url(#colorVisits)"
                                    strokeWidth={3}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Recent Activity / Messages */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="card"
                    style={{ minHeight: '350px' }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            🔔 Recent Messages
                        </h3>
                        <button
                            onClick={() => navigate('/messages')}
                            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.85rem', cursor: 'pointer', fontWeight: '500' }}
                        >
                            View All
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {recentMessages.length > 0 ? (
                            recentMessages.map((msg, idx) => (
                                <motion.div
                                    key={msg._id || idx}
                                    whileHover={{ x: 5 }}
                                    style={{
                                        padding: '12px',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px'
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontWeight: '600', color: '#fff', fontSize: '0.9rem' }}>{msg.name}</span>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                            {new Date(msg.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {msg.message}
                                    </p>
                                </motion.div>
                            ))
                        ) : (
                            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                                No recent messages
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Secondary Analytics Row */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2.5rem'
            }}>
                {/* Skill Proficiency Bar Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="card"
                    style={{ minHeight: '300px' }}
                >
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <Zap size={18} color="#f59e0b" /> Skill Proficiency
                    </h3>
                    <div style={{ height: '200px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={proficiencyData} layout="vertical">
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={12} width={70} axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: 'var(--surface2)', border: 'none', borderRadius: '8px' }} />
                                <Bar dataKey="level" fill="var(--primary)" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Project Distribution Pie Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    className="card"
                    style={{ minHeight: '300px' }}
                >
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <Target size={18} color="#ec4899" /> Project Distribution
                    </h3>
                    <div style={{ height: '200px', display: 'flex', alignItems: 'center' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ background: 'var(--surface2)', border: 'none', borderRadius: '8px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '10px' }}>
                            {categoryData.map(item => (
                                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                                    <span style={{ color: 'var(--text-muted)' }}>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Quick Stats / Health */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="card"
                    style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}
                >
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', padding: '12px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '12px' }}>
                            <Activity size={24} color="var(--primary)" />
                        </div>
                        <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>System Status</h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>All services are running smoothly</p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
                        <div style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Uptime</p>
                            <p style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--primary)' }}>99.9%</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>API Latency</p>
                            <p style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--accent)' }}>24ms</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Quick panel */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                style={{
                    background: 'var(--surface)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid var(--border)',
                    borderRadius: '18px',
                    padding: '2rem',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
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
