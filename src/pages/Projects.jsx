import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';

const ProjectCard = ({ project }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useMotionValue(0), { stiffness: 100, damping: 30 });
    const rotateY = useSpring(useMotionValue(0), { stiffness: 100, damping: 30 });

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

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -15, scale: 1.02, transition: { duration: 0.3 } }}
            transition={{ duration: 0.5, delay: project.delay }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="group relative bg-secondary border border-slate-700/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-emerald-400/80 hover:bg-emerald-400/5 hover:shadow-2xl hover:shadow-emerald-500/20 flex flex-col h-full cursor-pointer perspective-1000"
        >
            {/* Spotlight Glow Overlay */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"
                style={{
                    background: useMotionTemplate`radial-gradient(450px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.15), transparent 80%)`,
                }}
            />

            {/* Image Container */}
            <div className="h-64 overflow-hidden relative">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-dark/40 group-hover:bg-primary/20 transition-colors duration-500"></div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow relative z-10">
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="text-xs font-bold text-accent bg-accent/10 px-2 py-1 rounded uppercase tracking-wide">
                            {tag}
                        </span>
                    ))}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all duration-300">
                    {project.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                </p>

                <div className="flex justify-center items-center gap-4 pt-6 border-t border-slate-700/50 mt-auto">
                    <MagneticButton>
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-emerald-400/50 hover:bg-emerald-400/5 transition-all duration-300 text-sm font-bold uppercase tracking-widest flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                            Code
                        </a>
                    </MagneticButton>
                    <MagneticButton>
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-2.5 rounded-xl bg-primary text-white hover:bg-emerald-600 transition-all duration-300 text-sm font-bold uppercase tracking-widest shadow-lg shadow-primary/20 flex items-center gap-2"
                        >
                            Demo
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                    </MagneticButton>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const [filter, setFilter] = React.useState('All');

    const projectList = [
        {
            title: 'Internet Pay',
            description: 'A comprehensive digital payment platform designed for effortless bill management and secure transactions.',
            tags: ['React', 'Tailwind', 'React Router'],
            category: 'Web',
            link: 'https://internet-pay.vercel.app',
            github: 'https://github.com/nor-abdiwali',
            image: "/internet-pay.png",
            delay: 0
        },
        {
            title: 'Local Travel',
            description: 'Your ultimate travel companion. Explore destinations, plan itineraries, and discover new adventures seamlessly.',
            tags: ['HTML', 'CSS'],
            category: 'Design',
            link: 'https://travel-buddy-swart-one.vercel.app',
            github: 'https://github.com/nor-abdiwali',
            image: "/local-travel.png",
            delay: 0.2
        },
        {
            title: 'Guess My Number',
            description: 'An interactive logic game that challenges users to guess the hidden number with real-time feedback and score tracking.',
            tags: ['HTML', 'CSS', 'JavaScript'],
            category: 'Logic',
            link: 'https://guess-my-number-dun.vercel.app',
            github: 'https://github.com/nor-abdiwali',
            image: "/guess-my-number.png",
            delay: 0.4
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
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
                    Selected Projects
                </h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            </motion.div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 border ${filter === cat
                            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30'
                            : 'bg-secondary/40 text-slate-400 border-slate-700 hover:border-emerald-400/50 hover:text-white'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
                {filteredProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </motion.div>
        </section>
    );
};

export default Projects;
