import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Briefcase, Code, User, Star, Home as HomeIcon, Mail, PhoneCall, MessageSquare, Menu, X, LogOut } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Testimonials from './pages/Testimonials';
import HomeSettings from './pages/HomeSettings';
import AboutSettings from './pages/AboutSettings';
import ContactSettings from './pages/ContactSettings';
import Messages from './pages/Messages';
import './index.css';

/* ─── Nav links config ───────────────────── */
const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/projects', icon: Briefcase, label: 'Projects' },
  { to: '/home', icon: HomeIcon, label: 'Home Page' },
  { to: '/skills', icon: Code, label: 'Skills' },
  { to: '/about', icon: User, label: 'About' },
  { to: '/contact', icon: PhoneCall, label: 'Contact Info' },
  { to: '/testimonials', icon: Star, label: 'Testimonials' },
  { to: '/messages', icon: Mail, label: 'Messages' },
];

/* ─── Sidebar ────────────────────────────── */
const Sidebar = ({ open, onClose, adminInfo, onLogout }) => (
  <>
    {/* Overlay (mobile only) */}
    <div className={`sidebar-overlay ${open ? 'open' : ''}`} onClick={onClose} />

    <aside className={`sidebar ${open ? 'open' : ''}`}>
      {/* Header */}
      <div className="sidebar-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="sidebar-logo-text">Portfolio Admin</div>
          <div className="sidebar-logo-sub">Control Panel</div>
        </motion.div>

        {/* Close button (only visible on mobile) */}
        <button
          onClick={onClose}
          style={{
            background: 'var(--surface2)', border: '1px solid var(--border)',
            color: 'var(--text-muted)', borderRadius: '8px',
            width: '32px', height: '32px', cursor: 'pointer',
            display: 'none', alignItems: 'center', justifyContent: 'center',
          }}
          className="sidebar-close-btn"
        >
          <X size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {links.map(({ to, icon: Icon, label }, i) => (
          <motion.div
            key={to}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 * i, duration: 0.3 }}
          >
            <NavLink
              to={to}
              end={to === '/'}
              onClick={onClose}         /* close sidebar on mobile nav */
              className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      <div className="sidebar-footer">
        {adminInfo && (
          <div className="admin-profile" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <img src={adminInfo.profilePicture || '/profile.jpg'} alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: 'var(--text)', fontSize: '0.9rem', fontWeight: '600' }}>{adminInfo.name}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Admin</span>
            </div>
          </div>
        )}
        <button onClick={onLogout} className="logout-btn" style={{ width: '100%', padding: '8px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '15px', transition: 'all 0.2s' }}
          onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255, 69, 58, 0.1)'; e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.borderColor = 'rgba(255, 69, 58, 0.2)'; }}
          onMouseOut={(e) => { e.currentTarget.style.background = 'var(--surface2)'; e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
        >
          <LogOut size={16} /> Logout
        </button>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>© 2025 NOOR</span>
      </div>
    </aside>
  </>
);

/* ─── Page fade transition ───────────────── */
const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: 'easeIn' } },
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100%' }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
          <Routes location={location}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/home" element={<HomeSettings />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/about" element={<AboutSettings />} />
            <Route path="/contact" element={<ContactSettings />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/messages" element={<Messages />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ─── App ────────────────────────────────── */
function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminInfo, setAdminInfo] = useState(null);

  useEffect(() => {
    // Check sessionStorage instead of localStorage for automatic logout when browser is closed
    const userInfo = sessionStorage.getItem('adminInfo');
    if (userInfo) {
      setAdminInfo(JSON.parse(userInfo));
    }
  }, []);

  /* Close sidebar on resize to desktop */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setSidebarOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('adminInfo');
    setAdminInfo(null);
  };

  if (!adminInfo) {
    return <Login onLogin={setAdminInfo} />;
  }

  return (
    <Router>
      <div className="admin-layout">
        {/* ── Mobile topbar ── */}
        <div className="mobile-topbar">
          <span className="mobile-topbar-logo">Portfolio Admin</span>
          <button
            className="hamburger-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* ── Sidebar ── */}
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} adminInfo={adminInfo} onLogout={handleLogout} />

        {/* ── Main content ── */}
        <main className="admin-content">
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;
