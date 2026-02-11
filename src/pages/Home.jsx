import React from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';

const Home = () => {
    const [text, setText] = React.useState('');
    const [isDeleting, setIsDeleting] = React.useState(false);
    const [loopNum, setLoopNum] = React.useState(0);
    const [typingSpeed, setTypingSpeed] = React.useState(150);

    const roles = ["Full Stack Developer", "UI/UX Designer", "Creative Problem Solver"];

    React.useEffect(() => {
        const handleType = () => {
            const i = loopNum % roles.length;
            const fullText = roles[i];

            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );

            setTypingSpeed(isDeleting ? 80 : 150);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleType, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, typingSpeed]);

    return (
        <section className="relative min-h-[calc(100vh-80px)] flex flex-col-reverse md:flex-row items-center justify-center px-6 overflow-hidden max-w-7xl mx-auto gap-12 pt-20">

            {/* Text Content */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10 flex-1 space-y-8 text-center md:text-left"
            >
                {/* Status Indicator */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Available for Freelance
                </motion.div>

                {/* Mobile Profile Image Removed - Replaced with the main desktop one made responsive */}

                <p className="text-accent font-semibold tracking-[0.2em] uppercase text-sm md:text-base mb-2">
                    Welcome to my space
                </p>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6 tracking-tighter">
                    I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-accent">NOOR</span>
                </h1>

                <p className="text-lg md:text-2xl text-slate-400 max-w-2xl font-light leading-relaxed min-h-[3.5rem]">
                    A visionary <strong className="text-primary">{text}</strong>
                    <span className="animate-pulse border-r-2 border-primary ml-1 h-6"></span>
                    <br /> crafting immersive web experiences with modern technologies and a passion for design excellence.
                </p>

                {/* Quick Stats Swapped */}
                <div className="flex flex-wrap gap-8 justify-center md:justify-start py-4">
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">15+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Happy Clients</span>
                    </div>
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">20+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Projects Done</span>
                    </div>
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">1+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Year Experience</span>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start pt-4">
                    <MagneticButton>
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="group relative px-10 py-5 bg-primary text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl shadow-[0_10px_30px_rgba(16,185,129,0.3)] hover:shadow-[0_15px_40px_rgba(16,185,129,0.5)] transition-all duration-500 flex items-center justify-center gap-4 border border-emerald-400/30 overflow-hidden cursor-pointer"
                        >
                            <span className="relative z-10">View My Work</span>
                            <svg className="w-5 h-5 relative z-10 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </Link>
                    </MagneticButton>
                    <MagneticButton>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="group relative px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl hover:bg-white/10 hover:border-primary/50 transition-all duration-500 flex items-center justify-center gap-4 overflow-hidden cursor-pointer"
                        >
                            <span className="relative z-10">Let's Talk</span>
                            <svg className="w-5 h-5 relative z-10 transition-transform duration-500 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.8-.553L3 21l1.315-3.515C3.392 16.243 3 14.705 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                        </Link>
                    </MagneticButton>
                </div>
            </motion.div>

            {/* Desktop Image Content (Modern Tech Orbit) - Now visible on mobile too */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col flex-1 relative justify-center md:justify-end items-center md:mt-0"
            >
                {/* Mobile Status Indicator (Visible only on mobile, above image) */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="md:hidden inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Available for Freelance
                </motion.div>

                {/* Mobile Status Indicator Removed */}

                <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] flex items-center justify-center">

                    {/* Rotating Text Ring (The Halo) */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 z-0"
                    >
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                            <defs>
                                <path id="textCircle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                            </defs>
                            <text className="text-[3.8px] font-black uppercase tracking-[0.4em] fill-primary/40">
                                <textPath xlinkHref="#textCircle">
                                    CREATIVE DEVELOPER • FULL STACK ARCHITECT • PROBLEM SOLVER •
                                </textPath>
                            </text>
                        </svg>
                    </motion.div>

                    {/* Floating Tech Icons Orbit */}
                    <div className="absolute inset-0 z-20 pointer-events-none">
                        {/* Icon 1: React */}
                        <motion.div
                            animate={{
                                y: [0, -20, 0],
                                rotate: [0, 10, 0]
                            }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-[10%] left-[20%] p-3 md:p-4 bg-dark/60 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl"
                        >
                            <svg className="w-6 h-6 md:w-8 md:h-8 text-[#61DAFB]" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 11.5c.3 0 .5.2.5.5s-.2.5-.5.5-.5-.2-.5-.5.2-.5.5-.5zm9.5-.7c-1.3-3.6-4.5-5.9-8.4-5.9-3.9 0-7.1 2.3-8.4 5.9.1.2.2.3.4.4 1.3 3.6 4.5 5.9 8.4 5.9 3.9 0 7.1-2.3 8.4-5.9-.2-.1-.3-.2-.4-.4zm-8.4-4.8c3.2 0 5.8 1.9 6.9 4.8-1.1 2.9-3.7 4.8-6.9 4.8-3.2 0-5.8-1.9-6.9-4.8 1.1-2.9 3.7-4.8 6.9-4.8z" />
                            </svg>
                        </motion.div>

                        {/* Icon 2: Tailwind */}
                        <motion.div
                            animate={{
                                y: [0, 20, 0],
                                rotate: [0, -10, 0]
                            }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="absolute bottom-[15%] right-[10%] p-3 md:p-4 bg-dark/60 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl"
                        >
                            <svg className="w-6 h-6 md:w-8 md:h-8 text-[#38B2AC]" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                            </svg>
                        </motion.div>

                        {/* Icon 3: Node.js */}
                        <motion.div
                            animate={{
                                x: [0, 15, 0],
                                y: [0, -10, 0]
                            }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute top-[40%] right-[0%] p-2 md:p-3 bg-dark/60 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl"
                        >
                            <div className="w-5 h-5 md:w-6 md:h-6 bg-[#339933] rounded-full flex items-center justify-center font-black text-[6px] md:text-[8px] text-white">JS</div>
                        </motion.div>
                    </div>

                    {/* Main Profile Container */}
                    <div className="relative z-10 w-[70%] h-[70%]">
                        <div className="relative w-full h-full p-2 bg-gradient-to-tr from-primary/50 to-accent/50 rounded-full overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                            <img
                                src="/profile.jpg"
                                alt="NOOR Profile"
                                className="w-full h-full object-cover rounded-full border-4 border-dark shadow-2xl transition-all duration-700 hover:scale-105"
                            />
                        </div>
                        {/* Interactive Background Glow */}
                        <div className="absolute inset-0 -z-10 bg-primary/20 blur-[80px] rounded-full animate-pulse-slow"></div>

                        {/* Status Card Overlay */}
                        {/* Status Pill Overlay */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 }}
                            className="absolute bottom-6 left-0 right-0 mx-auto w-max px-4 py-2 bg-emerald-950/80 backdrop-blur-md border border-emerald-500/30 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.15)] flex items-center gap-3 z-50 hover:scale-105 transition-transform duration-300 ring-1 ring-emerald-500/20"
                        >
                            <div className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </div>
                            <span className="text-[10px] md:text-xs font-bold text-emerald-400 tracking-[0.2em] uppercase">
                                Portfolio Showcase
                            </span>
                        </motion.div>
                    </div>

                </div>
            </motion.div>

            {/* Background Effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10 animate-pulse-slow"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -z-10 animate-pulse-slow delay-1000"></div>

        </section>
    );
};

export default Home;
