import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const About = () => {
    const [aboutData, setAboutData] = useState({
        description: 'I specialize in building high-performance, visually stunning web applications. With a focus on modern architectures and user experience, I bridge the gap between complex backend logic and intuitive frontend interfaces.\n\nMy mission is to deliver clean, scalable code that solves real-world problems. Whether it\'s a sleek startup landing page or a complex enterprise dashboard, I bring precision and creativity to every line of code.',
        imageUrl: '/profile.jpg'
    });
    const [stats, setStats] = useState({
        experienceYears: 1,
        completedProjects: 20
    });

    useEffect(() => {
        // Fetch About content
        axios.get('https://portfolio-db-nu.vercel.app/api/about')
            .then(res => {
                if (res.data && Object.keys(res.data).length > 0) {
                    setAboutData({
                        description: res.data.description || aboutData.description,
                        imageUrl: res.data.imageUrl || aboutData.imageUrl
                    });
                }
            })
            .catch(err => console.error(err));

        // Fetch Stats from Home (since we moved them there)
        axios.get('https://portfolio-db-nu.vercel.app/api/home')
            .then(res => {
                if (res.data && Object.keys(res.data).length > 0) {
                    setStats({
                        experienceYears: res.data.experienceYears !== undefined ? res.data.experienceYears : 1,
                        completedProjects: res.data.completedProjects !== undefined ? res.data.completedProjects : 20
                    });
                }
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto flex flex-col items-center">
            {/* Centered Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
                    About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Me</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            </motion.div>

            <div className="flex flex-col md:flex-row items-center gap-16">
                {/* Profile Image Column */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/3 relative"
                >
                    <div className="relative group">
                        <div className="absolute inset-0 bg-primary/20 blur-[40px] rounded-2xl group-hover:bg-accent/20 transition-colors"></div>
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: 1, transition: { duration: 0.3 } }}
                            className="relative"
                        >
                            <img
                                src={aboutData.imageUrl}
                                alt="About"
                                className="relative w-full aspect-square object-cover rounded-2xl border-2 border-slate-700/50 shadow-2xl group-hover:border-primary/50 transition-all duration-500"
                            />
                        </motion.div>
                        {/* Experience Badge */}
                        <motion.div
                            whileHover={{ scale: 1.1, y: -8, transition: { duration: 0.3 } }}
                            className="absolute -bottom-6 -right-6 bg-secondary border border-slate-700 p-6 rounded-2xl shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-emerald-400/80 hover:bg-emerald-400/5 hover:shadow-emerald-500/20 group cursor-pointer"
                        >
                            <span className="block text-3xl font-black text-primary group-hover:scale-110 transition-transform">{stats.experienceYears}+</span>
                            <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Years Experience</span>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Text Content Column */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="w-full md:w-2/3 space-y-8"
                >
                    <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                        I'm a <span className="text-primary">Full Stack Developer</span>.
                    </h3>
                    <p className="text-lg text-slate-400 leading-relaxed whitespace-pre-wrap">
                        {aboutData.description}
                    </p>

                    <div className="pt-6">
                        <h4 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">My Technical Skills</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Git/GitHub'].map((skill, idx) => (
                                <div key={idx} className="bg-secondary/40 border border-slate-800 p-3 rounded-xl text-slate-300 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-emerald-400/80 hover:text-white hover:bg-emerald-400/5 hover:shadow-emerald-500/10 text-center">
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
