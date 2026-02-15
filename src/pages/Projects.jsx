import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    const githubIcon = <svg className="w-6 h-6 transition-all duration-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-dark/95 backdrop-blur-2xl"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 30 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-6xl max-h-[90vh] bg-[#0a0a0f]/80 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row backdrop-blur-3xl"
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-8 right-8 z-50 w-14 h-14 bg-white/5 hover:bg-primary text-white rounded-2xl flex items-center justify-center transition-all duration-500 border border-white/10 hover:border-primary group shadow-2xl backdrop-blur-xl"
                    >
                        <svg className="w-6 h-6 transform group-hover:rotate-90 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>

                    {/* Image Section */}
                    <div className="w-full lg:w-1/2 h-72 lg:h-auto relative overflow-hidden group/modal-img">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover/modal-img:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent lg:bg-gradient-to-r"></div>
                    </div>

                    {/* Content Section */}
                    <div className="w-full lg:w-1/2 p-8 lg:p-16 overflow-y-auto custom-scrollbar bg-gradient-to-br from-white/5 to-transparent">
                        <div className="flex flex-wrap gap-3 mb-8">
                            {project.tags.map((tag, i) => (
                                <span key={i} className="text-[10px] font-black text-primary bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-sm">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <h2 className="text-5xl lg:text-7xl font-black text-white mb-8 uppercase tracking-tighter leading-[0.9] group">
                            {project.title.split(' ')[0]} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{project.title.split(' ').slice(1).join(' ')}</span>
                        </h2>

                        <div className="space-y-12">
                            <section className="relative">
                                <span className="absolute -left-6 top-1 w-1 h-8 bg-primary rounded-full"></span>
                                <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-4 opacity-50">Expert Overview</h4>
                                <p className="text-slate-300 text-xl leading-relaxed font-light">
                                    {project.longDescription}
                                </p>
                            </section>

                            <section className="bg-white/5 border border-white/5 p-8 rounded-3xl">
                                <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-6 opacity-50">Technical Excellence</h4>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {project.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-4 text-slate-400 text-sm group/feat">
                                            <div className="w-6 h-6 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover/feat:bg-primary group-hover/feat:border-primary transition-colors duration-300">
                                                <svg className="w-3.5 h-3.5 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                            </div>
                                            <span className="group-hover/feat:text-white transition-colors">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section>
                                <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-4 opacity-50">System Architecture</h4>
                                <p className="text-slate-400 text-base leading-relaxed border-l border-white/10 pl-6">
                                    {project.techDetails}
                                </p>
                            </section>

                            <div className="flex flex-col sm:flex-row gap-6 pt-8">
                                <MagneticButton>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-10 py-5 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-emerald-400/80 hover:bg-emerald-400/5 transition-all duration-500 font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-4 group/box shadow-lg hover:shadow-emerald-500/20"
                                    >
                                        {githubIcon}
                                        Source Code
                                    </a>
                                </MagneticButton>
                                <MagneticButton>
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-10 py-5 rounded-2xl bg-primary text-white hover:bg-emerald-600 transition-all duration-500 font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-4 shadow-[0_10px_30px_rgba(16,185,129,0.3)] hover:shadow-[0_15px_40px_rgba(16,185,129,0.4)] hover:-translate-y-1"
                                    >
                                        Launch Project
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                    </a>
                                </MagneticButton>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const ProjectCard = ({ project, onOpen, index }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useMotionValue(0), { stiffness: 100, damping: 30 });
    const rotateY = useSpring(useMotionValue(0), { stiffness: 100, damping: 30 });

    const githubIcon = <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>;

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        let { left, top, width, height } = currentTarget.getBoundingClientRect();
        const x = clientX - left;
        const y = clientY - top;
        mouseX.set(x);
        mouseY.set(y);

        const rX = ((y - height / 2) / height) * -20;
        const rY = ((x - width / 2) / width) * 20;
        rotateX.set(rX);
        rotateY.set(rY);
    }

    const handleMouseLeave = () => {
        rotateX.set(0);
        rotateY.set(0);
    };

    // Format index to 01, 02...
    const formattedNumber = (index + 1).toString().padStart(2, '0');

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -15, scale: 1.02, transition: { duration: 0.3 } }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className={`group relative bg-[#0a0a0f]/40 backdrop-blur-md border border-white/5 rounded-[2rem] overflow-hidden flex flex-col h-full transition-all duration-500 hover:border-primary/30 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] ${project.gridSpan}`}
        >
            {/* Project Number Background */}
            <span className="absolute top-4 right-8 text-7xl font-black text-white/[0.03] select-none group-hover:text-primary/[0.05] transition-colors duration-500">
                {formattedNumber}
            </span>

            {/* Spotlight Glow */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 group-hover:opacity-100 transition duration-500"
                style={{
                    background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.15), transparent 80%)`,
                }}
            />

            {/* Image Section */}
            <div className="relative h-64 lg:h-80 overflow-hidden m-4 rounded-[1.5rem]">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                />

                {/* Floating Tech Badges (Hover Only) */}
                <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2 pointer-events-none">
                    <AnimatePresence>
                        {project.tags.map((tag, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, scale: 0.5, y: -10 }}
                                whileHover={{ scale: 1.1 }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    y: 0,
                                    transition: { delay: i * 0.05 }
                                }}
                                className="px-3 py-1 bg-dark/80 backdrop-blur-lg border border-white/10 rounded-full text-[8px] font-black text-primary uppercase tracking-widest shadow-xl"
                            >
                                {tag}
                            </motion.span>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Hover Action Overlay (Icon-Only Square Design) */}
                <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-row items-center justify-center gap-8 px-4 pointer-events-auto">
                    <MagneticButton>
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-24 h-24 flex items-center justify-center bg-[#0a0a0f]/80 border-4 border-primary/40 rounded-[2.5rem] text-white scale-75 group-hover:scale-100 transition-all duration-500 hover:border-primary hover:bg-[#0a0a0f] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] shadow-2xl relative overflow-hidden group/btn"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:animate-shimmer" />
                            <div className="scale-[2] transition-transform duration-500 group-hover/btn:scale-[2.2]">
                                {githubIcon}
                            </div>
                        </a>
                    </MagneticButton>

                    <MagneticButton>
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-24 h-24 flex items-center justify-center bg-[#0a0a0f]/80 border-4 border-primary/40 rounded-[2.5rem] text-white scale-75 group-hover:scale-100 transition-all duration-500 hover:border-primary hover:bg-[#0a0a0f] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] shadow-2xl relative overflow-hidden group/btn"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:animate-shimmer" />
                            <svg className="w-10 h-10 transition-transform duration-500 group-hover/btn:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </MagneticButton>
                </div>
            </div>

            {/* Content Section */}
            <div className="px-8 pb-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter group-hover:text-primary transition-colors">
                    {project.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                    {project.description}
                </p>

                {/* View Details Button */}
                <div className="mt-auto pt-6">
                    <div
                        onClick={onOpen}
                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary group-hover:gap-4 transition-all duration-300 cursor-pointer hover:text-white"
                    >
                        EXPLORE PROJECT <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const [filter, setFilter] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);

    const projectList = [
        {
            title: 'Internet Pay',
            description: 'A comprehensive digital payment platform designed for effortless bill management and secure transactions.',
            longDescription: 'Internet Pay is a next-generation fintech solution designed to streamline digital transactions. Built with a focus on institutional-grade security and elite user experience, it features real-time billing updates, military-grade encrypted payment gateways, and a responsive dashboard for comprehensive financial oversight.',
            features: [
                'Real-time Multi-Bill Tracking',
                'AES-256 Encrypted Payment Gateways',
                'Advanced Transaction Analytics',
                'Precision Invoice Automation'
            ],
            techDetails: 'Architected using React.js and Tailwind CSS for a high-performance frontend. Leveraging React Hooks for state synchronization and React Router for fluid, SPA navigation. The system is designed for high-concurrency environments.',
            tags: ['React', 'Tailwind CSS'],
            category: 'Web',
            gridSpan: 'md:col-span-4 lg:col-span-4',
            link: 'https://internet-pay.vercel.app',
            github: 'https://github.com/nor-abdiwali',
            image: "/internet-pay.png",
        },
        {
            title: 'Local Travel',
            description: 'Your ultimate travel companion. Explore destinations, plan itineraries, and discover new adventures seamlessly.',
            longDescription: 'Local Travel is an immersive travel discovery platform that connects modern explorers with hidden gems and bespoke local experiences. It leverages high-performance rendering and a minimal UI to provide a frictionless itinerary planning environment for high-end travelers.',
            features: [
                'Dynamic Geospatial Mapping',
                'AI-Driven Itinerary Optimization',
                '4K Resolution Image Assets',
                'Bespoke Adventure Curation'
            ],
            techDetails: 'Developed with a focus on progressive web performance using HTML5/CSS3 and advanced JavaScript. Implementation utilizes CSS Grid for complex fluid layouts and optimized image delivery pipelines.',
            tags: ['HTML', 'CSS'],
            category: 'Design',
            gridSpan: 'md:col-span-2 lg:col-span-2',
            link: 'https://travel-buddy-swart-one.vercel.app',
            github: 'https://github.com/nor-abdiwali',
            image: "/local-travel.png",
        },
        {
            title: 'Guess My Number',
            description: 'An interactive logic game that challenges users to guess the hidden number with real-time feedback and score tracking.',
            longDescription: 'Guess My Number is a sophisticated logic-based interactive platform that demonstrates professional-grade state management and low-latency interactive feedback loops. It features a polished "Neo-Dark" aesthetic with dynamic cross-session score tracking.',
            features: [
                'Micro-Interaction Feedback Engine',
                'Persistent Session Management',
                'Adaptive Difficulty Scaling',
                'Premium Haptic-Inspired UI'
            ],
            techDetails: 'Pure JavaScript implementation showcasing complex algorithmic game logic and DOM synchronization. Styled with customized CSS3 variables for a high-end, responsive dark-mode gaming aesthetic.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            category: 'Logic',
            gridSpan: 'md:col-span-3 lg:col-span-3',
            link: 'https://guess-my-number-dun.vercel.app',
            github: 'https://github.com/nor-abdiwali',
            image: "/guess-my-number.png",
        },
        {
            title: 'Roll Dice',
            description: 'An interactive dice rolling game featuring dynamic animations, real-time score tracking, and competitive two-player gameplay.',
            longDescription: 'Roll Dice is a premium interactive gaming experience built with vanilla JavaScript. It features smooth animations, real-time score management, and an elegant UI that brings the classic dice game to life with modern web technologies.',
            features: [
                'Real-Time Score Tracking',
                'Smooth Dice Roll Animations',
                'Two-Player Competitive Mode',
                'Responsive Game Controls'
            ],
            techDetails: 'Built with pure HTML5, CSS3, and JavaScript, showcasing advanced DOM manipulation and event handling. Features custom CSS animations for dice rolls and a clean, minimalist design optimized for all screen sizes.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            category: 'Logic',
            gridSpan: 'md:col-span-2 lg:col-span-2',
            link: 'https://ludo-game-orcin.vercel.app/',
            github: 'https://github.com/nor-abdiwali',
            image: "/roll-dice.png",
        },
        {
            title: 'Restaurant',
            description: 'A modern restaurant website featuring elegant design, interactive menu displays, and seamless user experience for dining discovery.',
            longDescription: 'Restaurant is a sophisticated dining platform that showcases culinary excellence through stunning visuals and intuitive navigation. Built with a focus on premium aesthetics and user engagement, it delivers an immersive digital dining experience.',
            features: [
                'Interactive Menu Showcase',
                'High-Resolution Food Photography',
                'Responsive Mobile-First Design',
                'Smooth Scroll Navigation'
            ],
            techDetails: 'Crafted using semantic HTML5, advanced CSS3 with Flexbox and Grid layouts, and vanilla JavaScript for interactive elements. Optimized for performance with lazy-loaded images and smooth transitions.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            category: 'Design',
            gridSpan: 'md:col-span-3 lg:col-span-3',
            link: 'https://restuarant-eight.vercel.app/',
            github: 'https://github.com/nor-abdiwali',
            image: "/restaurant.png",
        }
    ];

    const filteredProjects = filter === 'All'
        ? projectList
        : projectList.filter(p => p.category === filter);

    const categories = ['All', 'Web', 'Design', 'Logic'];

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                {/* Portfolio Showcase Badge Removed */}
                <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
                    Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Works</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            </motion.div>

            {/* Filter Buttons - Glassmorphism */}
            <div className="flex flex-wrap justify-center gap-3 mb-16 px-4 py-3 bg-white/5 backdrop-blur-xl border border-white/5 rounded-full w-fit mx-auto shadow-2xl">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-8 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 relative overflow-hidden group ${filter === cat
                            ? 'text-white'
                            : 'text-slate-500 hover:text-slate-300'
                            }`}
                    >
                        {filter === cat && (
                            <motion.div
                                layoutId="activeFilter"
                                className="absolute inset-0 bg-primary shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        <span className="relative z-10">{cat}</span>
                    </button>
                ))}
            </div>

            {/* Bento Grid Layout */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-6 gap-6 min-h-[800px]"
            >
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, index) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                            index={index}
                            onOpen={() => setSelectedProject(project)}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
