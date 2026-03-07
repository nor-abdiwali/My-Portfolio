import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

/* ─── Skillicons CDN — Exact brand icons ─────────────────────── */
const SkillIcon = ({ name, size = 24 }) => (
    <img
        src={`https://skillicons.dev/icons?i=${name}`}
        alt={name}
        width={size}
        height={size}
        className="object-contain"
    />
);

/* Map display names to skillicons keys */
const ICON_MAP = {
    'react': 'react',
    'javascript': 'js',
    'js': 'js',
    'tailwind css': 'tailwind',
    'tailwind': 'tailwind',
    'html5': 'html',
    'html': 'html',
    'css3': 'css',
    'css': 'css',
    'node.js': 'nodejs',
    'nodejs': 'nodejs',
    'node': 'nodejs',
    'express': 'express',
    'mongodb': 'mongodb',
    'git & github': 'github',
    'github': 'github',
    'git': 'git',
    'figma': 'figma',
    'next.js': 'nextjs',
    'typescript': 'ts',
    'vscode': 'vscode',
};

const getIconKey = (name) => {
    const lower = name.toLowerCase().trim();
    return ICON_MAP[lower] || ICON_MAP[lower.replace(/[.\s]/g, '')] || 'devto';
};

const Skills = () => {
    const [frontendSkills, setFrontendSkills] = useState([
        { name: 'React', level: 95 },
        { name: 'JavaScript', level: 92 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 94 },
    ]);

    const [backendSkills, setBackendSkills] = useState([
        { name: 'Node.js', level: 90 },
        { name: 'Express', level: 91 },
        { name: 'MongoDB', level: 92 },
    ]);

    const [tools, setTools] = useState([
        { name: 'Git & GitHub', level: 93 },
        { name: 'Figma', level: 90 },
    ]);

    useEffect(() => {
        axios.get('https://portfolio-db-nu.vercel.app/api/skills')
            .then(res => {
                if (res.data && res.data.length > 0) {
                    const updatedFrontend = [];
                    const updatedBackend = [];
                    const updatedTools = [];

                    res.data.forEach(skill => {
                        const item = { name: skill.name, level: skill.level };
                        if (skill.category === 'Frontend') updatedFrontend.push(item);
                        else if (skill.category === 'Backend') updatedBackend.push(item);
                        else updatedTools.push(item);
                    });

                    if (updatedFrontend.length > 0) setFrontendSkills(updatedFrontend);
                    if (updatedBackend.length > 0) setBackendSkills(updatedBackend);
                    if (updatedTools.length > 0) setTools(updatedTools);
                }
            })
            .catch(err => console.error(err));
    }, []);

    const SkillCategory = ({ title, skills, delay }) => (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, y: -8, transition: { duration: 0.3 } }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true }}
            className="bg-secondary/30 p-8 rounded-3xl border border-slate-700/50 transition-all duration-300 hover:border-emerald-400/80 hover:bg-emerald-400/5 hover:shadow-2xl hover:shadow-emerald-500/20 cursor-pointer"
        >
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-primary/30 pb-4">{title}</h3>
            <div className="space-y-6">
                {skills.map((skill, i) => (
                    <div key={i} className="group">
                        <div className="flex justify-between mb-2 text-slate-300 font-medium items-center">
                            <div className="flex items-center gap-3">
                                <SkillIcon name={getIconKey(skill.name)} size={24} />
                                <span>{skill.name}</span>
                            </div>
                            <span className="text-primary">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-dark h-2 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                transition={{ duration: 1, delay: delay + 0.2 }}
                                viewport={{ once: true }}
                                className="bg-accent h-full rounded-full group-hover:bg-primary transition-colors duration-300"
                            ></motion.div>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );

    const allSkills = [...frontendSkills, ...backendSkills, ...tools];

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto text-center md:text-left">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
                    My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Skills</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
                <SkillCategory title="Frontend Expertise" skills={frontendSkills} delay={0} />
                <SkillCategory title="Backend Logic" skills={backendSkills} delay={0.2} />
                <SkillCategory title="Tools & Design" skills={tools} delay={0.4} />
            </div>

            {/* Infinite Marquee */}
            <div className="relative py-12 bg-secondary/20 rounded-3xl border border-slate-800/50 overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none"></div>

                <div className="animate-marquee whitespace-nowrap flex items-center gap-12">
                    {[...allSkills, ...allSkills].map((skill, i) => (
                        <div key={i} className="flex items-center gap-3 px-8 py-4 bg-dark/40 border border-slate-700/30 rounded-2xl hover:border-emerald-400/50 transition-colors group cursor-pointer">
                            <SkillIcon name={getIconKey(skill.name)} size={28} />
                            <span className="text-xl font-bold text-slate-400 group-hover:text-white transition-colors">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
