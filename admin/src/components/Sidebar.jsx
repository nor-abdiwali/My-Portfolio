import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    LayoutDashboard, Briefcase, Code, User,
    MessageSquare, Home as HomeIcon, Mail, PhoneCall, Star
} from 'lucide-react';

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

const Sidebar = () => {
    return (
        <aside className="sidebar">
            {/* Header */}
            <div className="sidebar-header">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="sidebar-logo-text">Portfolio Admin</div>
                    <div className="sidebar-logo-sub">Control Panel</div>
                </motion.div>
            </div>

            {/* Nav */}
            <nav className="sidebar-nav">
                {links.map(({ to, icon: Icon, label }, i) => (
                    <motion.div
                        key={to}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.35 }}
                    >
                        <NavLink
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) =>
                                isActive ? 'nav-item active' : 'nav-item'
                            }
                        >
                            <Icon size={18} strokeWidth={2} />
                            {label}
                        </NavLink>
                    </motion.div>
                ))}
            </nav>

            {/* Footer */}
            <div className="sidebar-footer">
                © 2025 NOOR
            </div>
        </aside>
    );
};

export default Sidebar;
