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
        <section className="relative min-h-[calc(100vh-80px)] flex flex-col md:flex-row items-center justify-center px-6 overflow-hidden max-w-7xl mx-auto gap-12 pt-20">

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
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Available for Freelance
                </motion.div>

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

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-8 justify-center md:justify-start py-4">
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">2+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Years Experience</span>
                    </div>
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">20+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Projects Done</span>
                    </div>
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">15+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Happy Clients</span>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start pt-4">
                    <MagneticButton>
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="px-8 py-4 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/30 hover:bg-emerald-500 hover:shadow-emerald-500/40 border border-transparent hover:border-emerald-400/50 transition-all transform  cursor-pointer text-center block"
                        >
                            View My Work
                        </Link>
                    </MagneticButton>
                    <MagneticButton>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="px-8 py-4 border border-slate-600 text-slate-300 font-bold rounded-full hover:border-emerald-400 hover:text-white hover:shadow-emerald-500/20 transition-all transform cursor-pointer text-center block"
                        >
                            Let's Talk
                        </Link>
                    </MagneticButton>
                </div>
            </motion.div>

            {/* Image Content */}
            {/* Image Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -20, 0]
                }}
                transition={{
                    opacity: { duration: 0.8, delay: 0.2 },
                    scale: { duration: 0.8, delay: 0.2 },
                    y: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }
                }}
                className="flex-1 relative flex justify-center md:justify-end"
            >
                <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] group">
                    {/* Glowing Background Glows */}
                    <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full group-hover:bg-accent/20 transition-colors duration-1000"></div>

                    {/* Profile Image with Gradient Border */}
                    <div className="relative w-full h-full p-2 bg-gradient-to-tr from-primary/50 to-accent/50 rounded-full">
                        <img
                            src="/profile.jpg"
                            alt="NOOR Profile"
                            className="w-full h-full object-cover rounded-full border-4 border-dark shadow-2xl transition-all duration-500 group-hover:scale-[1.02]"
                        />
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
