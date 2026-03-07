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
    const [homeData, setHomeData] = React.useState({
        title: 'NOOR',
        subtitle: 'Front End Web Developer',
        description: 'crafting immersive web experiences with modern technologies and a passion for design excellence.',
        greeting: 'Welcome to my space',
        imageUrl: '/profile.jpg',
        experienceYears: 1,
        completedProjects: 20,
        happyClients: 15
    });

    React.useEffect(() => {
        import('axios').then(axios => {
            axios.default.get('https://portfolio-db-nu.vercel.app/api/home')
                .then(res => {
                    if (res.data && Object.keys(res.data).length > 0) {
                        setHomeData({
                            title: res.data.title || 'NOOR',
                            subtitle: res.data.subtitle || 'Front End Web Developer',
                            description: res.data.description || 'crafting immersive web experiences...',
                            greeting: res.data.greeting || 'Welcome to my space',
                            imageUrl: res.data.imageUrl || '/profile.jpg',
                            experienceYears: res.data.experienceYears !== undefined ? res.data.experienceYears : 1,
                            completedProjects: res.data.completedProjects !== undefined ? res.data.completedProjects : 20,
                            happyClients: res.data.happyClients !== undefined ? res.data.happyClients : 15
                        });
                    }
                })
                .catch(err => console.error(err));
        });
    }, []);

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

    const orbitSkills = [
        {
            name: 'React',
            color: '#61dafb',
            bg: 'rgba(97,218,251,0.12)',
            icon: (
                <svg viewBox="-11.5 -10.232 23 20.463" width="34" height="34">
                    <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
                    <g stroke="#61dafb" strokeWidth="1" fill="none">
                        <ellipse rx="11" ry="4.2" />
                        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                    </g>
                </svg>
            ),
        },
        {
            name: 'MongoDB',
            color: '#47A248',
            bg: 'rgba(71,162,72,0.12)',
            icon: (
                <svg viewBox="0 0 32 32" width="34" height="34" fill="none">
                    <path d="M16 2C16 2 9 10.5 9 17C9 20.866 12.134 24 16 24C19.866 24 23 20.866 23 17C23 10.5 16 2 16 2Z" fill="#47A248" />
                    <path d="M16 24V30" stroke="#47A248" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M16 2C16 2 9 10.5 9 17C9 20.866 12.134 24 16 24" fill="#A8D5A2" fillOpacity="0.4" />
                </svg>
            ),
        },
        {
            name: 'Node.js',
            color: '#68A063',
            bg: 'rgba(104,160,99,0.12)',
            icon: (
                <svg viewBox="0 0 256 282" width="34" height="34">
                    <path d="M116.504 3.58a23.26 23.26 0 0 1 23 0l99.19 57.3a23 23 0 0 1 11.5 19.92v114.6a23 23 0 0 1-11.5 19.93l-99.19 57.27a23.26 23.26 0 0 1-23 0L17.314 215.33A23 23 0 0 1 5.814 195.4V80.8a23 23 0 0 1 11.5-19.92L116.504 3.58z" fill="#68A063" />
                    <path d="M128 52L62 90v76l66 38 66-38V90z" fill="#fff" fillOpacity="0.15" />
                    <text x="90" y="165" fill="#fff" fontSize="68" fontWeight="900" fontFamily="Arial,sans-serif">JS</text>
                </svg>
            ),
        },
        {
            name: 'Figma',
            color: '#A259FF',
            bg: 'rgba(162,89,255,0.12)',
            icon: (
                <svg viewBox="0 0 38 57" width="34" height="34">
                    <path d="M19 28.5a9.5 9.5 0 1 1 0-19h9.5a9.5 9.5 0 0 1 0 19H19z" fill="#1ABCFE" />
                    <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z" fill="#0ACF83" />
                    <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19z" fill="#FF7262" />
                    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
                    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
                </svg>
            ),
        },
    ];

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

                <p className="text-accent font-semibold tracking-[0.2em] uppercase text-sm md:text-base mb-2">
                    {homeData.greeting}
                </p>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6 tracking-tighter">
                    {homeData.title.split(' ').map((word, i) => i === homeData.title.split(' ').length - 1 ? <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-accent">{word}</span> : word + ' ')}
                </h1>

                <p className="text-lg md:text-2xl text-slate-400 max-w-2xl font-light leading-relaxed min-h-[3.5rem]">
                    A visionary <strong className="text-primary">{text || homeData.subtitle}</strong>
                    <span className="animate-pulse border-r-2 border-primary ml-1 h-6"></span>
                    <br /> {homeData.description}
                </p>

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-8 justify-center md:justify-start py-4">
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">{homeData.happyClients}+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Happy Clients</span>
                    </div>
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">{homeData.completedProjects}+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Projects Done</span>
                    </div>
                    <div className="flex flex-col p-4 rounded-2xl border border-transparent hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 group">
                        <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">{homeData.experienceYears}+</span>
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
                            <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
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

            {/* Desktop Image Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col flex-1 relative justify-center md:justify-end items-center md:mt-0"
            >
                <motion.div
                    animate={{ y: [0, -18, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] flex items-center justify-center"
                >

                    {/* Rotating Text Ring */}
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

                    {/* Main Profile Container */}
                    <div className="relative z-10 w-[75%] h-[75%]">
                        <div className="relative w-full h-full p-2 bg-gradient-to-tr from-primary/50 to-accent/50 rounded-full overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                            <img
                                src={homeData.imageUrl}
                                alt="Profile"
                                className="w-full h-full object-cover rounded-full border-4 border-dark"
                            />
                        </div>

                        {/* Floating Tech Icons */}
                        {orbitSkills.map((skill, i) => {
                            const positions = [
                                { left: '-15%', top: '5%' },   // top-left
                                { left: '95%', top: '15%' },   // top-right
                                { left: '90%', top: '75%' },   // bottom-right
                                { left: '-10%', top: '70%' },  // bottom-left
                            ];
                            const pos = positions[i];

                            return (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        y: [0, -15, 0],
                                        rotate: [0, 5, -5, 0],
                                    }}
                                    transition={{
                                        opacity: { delay: 1 + i * 0.2, duration: 0.5 },
                                        scale: { delay: 1 + i * 0.2, duration: 0.5, type: 'spring' },
                                        y: { duration: 3 + i, repeat: Infinity, ease: "easeInOut" },
                                        rotate: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" }
                                    }}
                                    className="absolute p-3 rounded-2xl backdrop-blur-md border shadow-2xl z-20 group"
                                    style={{
                                        left: pos.left,
                                        top: pos.top,
                                        background: skill.bg,
                                        borderColor: `${skill.color}44`,
                                    }}
                                >
                                    {skill.icon}
                                    {/* Tooltip */}
                                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-dark/90 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
                                        {skill.name}
                                    </div>
                                </motion.div>
                            );
                        })}

                        {/* Status Pill */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 }}
                            className="absolute bottom-6 left-0 right-0 mx-auto w-max px-4 py-2 bg-emerald-950/80 backdrop-blur-md border border-emerald-500/30 rounded-full flex items-center gap-3 z-50 shadow-lg hover:scale-105 transition-transform"
                        >
                            <div className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </div>
                            <span className="text-[10px] md:text-xs font-bold text-emerald-400 tracking-[0.2em] uppercase">
                                Available for Hire
                            </span>
                        </motion.div>
                    </div> {/* Close Profile Container (238) */}
                </motion.div> {/* Close Floating container (217) */}
            </motion.div> {/* Close Layout motion.div (211) */}
        </section>
    );
};

export default Home;
