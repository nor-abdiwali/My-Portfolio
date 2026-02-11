import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredItem, setHoveredItem] = useState(null);
    const [activeItem, setActiveItem] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMenu = () => setIsOpen(false);

    const navItems = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Services', to: 'services' },
        { name: 'Projects', to: 'projects' },
        { name: 'Testimonials', to: 'testimonials' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none"
        >
            <motion.div
                animate={{
                    width: isScrolled ? 'auto' : '100%',
                    y: isScrolled ? 20 : 0,
                    borderRadius: isScrolled ? '100px' : '0px',
                    paddingX: isScrolled ? '2rem' : '1rem',
                }}
                transition={{ type: "spring", stiffness: 200, damping: 30 }}
                className={`pointer-events-auto relative flex items-center justify-between h-20 px-8 transition-all duration-500 ${isScrolled
                    ? 'bg-dark/80 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
                    : 'bg-dark/95 backdrop-blur-md border-b border-white/5'
                    }`}
            >
                {/* Aurora Glow Effect (only visible when scrolled) */}
                {isScrolled && (
                    <div className="absolute inset-0 -z-10 overflow-hidden rounded-full">
                        <div className="absolute inset-[-50%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent animate-pulse-slow"></div>
                    </div>
                )}

                {/* Logo/Name */}
                <div className="flex-shrink-0 cursor-pointer mr-8">
                    <Link
                        to="home"
                        smooth={true}
                        duration={500}
                        className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary transition-all duration-500"
                    >
                        NOOR<span className="text-white">.</span>
                    </Link>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden lg:block">
                    <ul className="flex items-center space-x-1 text-[10px] font-black uppercase tracking-[0.2em]">
                        {navItems.map((item) => (
                            <li key={item.name} className="relative group">
                                <Link
                                    to={item.to}
                                    smooth={true}
                                    duration={500}
                                    offset={-80}
                                    spy={true}
                                    activeClass="text-white"
                                    onSetActive={() => setActiveItem(item.name)}
                                    onMouseEnter={() => setHoveredItem(item.name)}
                                    onMouseLeave={() => setHoveredItem(null)}
                                    className={`px-4 py-2 transition-colors relative z-10 cursor-pointer block ${activeItem === item.name ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}
                                >
                                    {item.name}
                                </Link>

                                <AnimatePresence>
                                    {(hoveredItem === item.name || (!hoveredItem && activeItem === item.name)) && (
                                        <motion.div
                                            layoutId="nav-bg"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                            className={`absolute inset-0 rounded-full -z-0 ${activeItem === item.name ? 'bg-primary/20 border border-primary/20' : 'bg-white/5'}`}
                                        />
                                    )}
                                </AnimatePresence>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Hire Me Button (Desktop) */}
                <div className="hidden lg:flex items-center ml-8">
                    <MagneticButton>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="px-6 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all duration-300 cursor-pointer block border border-emerald-400/50"
                        >
                            Hire Me
                        </Link>
                    </MagneticButton>
                </div>

                {/* Mobile Hamburger */}
                <div className="lg:hidden ml-4">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 rounded-full text-white hover:bg-white/10 transition-colors"
                    >
                        <div className="w-6 h-5 relative flex flex-col justify-between items-end">
                            <motion.span
                                animate={isOpen ? { rotate: 45, y: 9, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                                className="h-0.5 bg-white rounded-full transition-all"
                            />
                            <motion.span
                                animate={isOpen ? { opacity: 0 } : { opacity: 1, width: "70%" }}
                                className="h-0.5 bg-primary rounded-full transition-all"
                            />
                            <motion.span
                                animate={isOpen ? { rotate: -45, y: -9, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                                className="h-0.5 bg-white rounded-full transition-all"
                            />
                        </div>
                    </button>
                </div>
            </motion.div>

            {/* Mobile Menu Dropdown */}
            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] lg:hidden bg-[#0a0a0f]/95 backdrop-blur-3xl flex flex-col justify-center items-center pointer-events-auto"
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeMenu}
                            className="absolute top-8 right-8 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all border border-transparent hover:border-white/10"
                        >
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        <motion.ul
                            className="flex flex-col items-center gap-8"
                            style={{ perspective: "1000px" }}
                            initial="closed"
                            animate="open"
                            exit="closed"
                            variants={{
                                open: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                                },
                                closed: {
                                    opacity: 0,
                                    transition: { staggerChildren: 0.05, staggerDirection: -1 }
                                }
                            }}
                        >
                            {navItems.map((item) => (
                                <motion.li
                                    key={item.name}
                                    variants={{
                                        open: {
                                            opacity: 1,
                                            y: 0,
                                            rotateX: 0,
                                            scale: 1,
                                            filter: "blur(0px)",
                                            transition: { type: "spring", stiffness: 200, damping: 20 }
                                        },
                                        closed: {
                                            opacity: 0,
                                            y: -100, // Increased fall distance
                                            rotateX: -45, // More dramatic tilt
                                            scale: 0.8,
                                            filter: "blur(10px)",
                                            transition: { type: "spring", stiffness: 300, damping: 30 }
                                        }
                                    }}
                                    style={{ transformStyle: "preserve-3d" }}
                                >
                                    <Link
                                        to={item.to}
                                        smooth={true}
                                        duration={500}
                                        offset={-80}
                                        onClick={closeMenu}
                                        className="text-4xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 hover:to-primary transition-all duration-500 cursor-pointer block"
                                    >
                                        {item.name}
                                    </Link>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;
