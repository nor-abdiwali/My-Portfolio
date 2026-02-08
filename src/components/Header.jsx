import { useState } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredItem, setHoveredItem] = useState(null);
    const [activeItem, setActiveItem] = useState('home');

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
        <header className="fixed top-0 w-full z-50 bg-dark/95 backdrop-blur-md border-b border-white/5 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo/Name */}
                    <div className="flex-shrink-0 cursor-pointer">
                        <Link
                            to="home"
                            smooth={true}
                            duration={500}
                            className="text-3xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary transition-all duration-500"
                        >
                            NOOR<span className="text-white">.</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <nav className="hidden lg:block">
                        <ul className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest">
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
                                        className={`px-4 py-2 transition-colors relative z-10 cursor-pointer block ${activeItem === item.name ? 'text-white' : 'text-slate-400'}`}
                                    >
                                        {item.name}
                                    </Link>

                                    {/* Sliding Highlight Background (Persistent for active/hovered) */}
                                    <AnimatePresence>
                                        {(hoveredItem === item.name || (!hoveredItem && activeItem === item.name)) && (
                                            <motion.div
                                                layoutId="nav-bg"
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                                className={`absolute inset-0 rounded-full -z-0 ${activeItem === item.name ? 'bg-primary/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-primary/10'}`}
                                            />
                                        )}
                                    </AnimatePresence>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Mobile Hamburger */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10 focus:outline-none transition-colors"
                        >
                            <motion.div
                                animate={isOpen ? "open" : "closed"}
                                className="h-6 w-6 relative"
                            >
                                {!isOpen ? (
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                ) : (
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                )}
                            </motion.div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="lg:hidden bg-secondary border-t border-white/10 absolute w-full left-0 overflow-hidden shadow-2xl"
                    >
                        <motion.ul
                            initial="closed"
                            animate="open"
                            variants={{
                                open: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
                                closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }
                            }}
                            className="flex flex-col py-6 px-4 space-y-2"
                        >
                            {navItems.map((item) => (
                                <motion.li
                                    key={item.name}
                                    variants={{
                                        open: { opacity: 1, x: 0 },
                                        closed: { opacity: 0, x: -20 }
                                    }}
                                >
                                    <Link
                                        to={item.to}
                                        smooth={true}
                                        duration={500}
                                        offset={-80}
                                        onClick={closeMenu}
                                        className="block px-6 py-4 rounded-xl text-lg font-bold text-gray-200 hover:bg-primary/20 hover:text-primary transition-all cursor-pointer border border-transparent hover:border-primary/30"
                                    >
                                        {item.name}
                                    </Link>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
