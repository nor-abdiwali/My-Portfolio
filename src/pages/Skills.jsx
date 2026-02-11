import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const icons = {
        react: <svg className="w-6 h-6" viewBox="-11.5 -10.23174 23 20.46348"><circle cx="0" cy="0" r="2.05" fill="#61dafb" /><g stroke="#61dafb" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2" /><ellipse rx="11" ry="4.2" transform="rotate(60)" /><ellipse rx="11" ry="4.2" transform="rotate(120)" /></g></svg>,
        js: <svg className="w-6 h-6" viewBox="0 0 448 512" fill="#F7DF1E"><path d="M0 32v448h448V32H0zm243.8 349.4c0 43.6-25.6 63.5-62.9 63.5-33.7 0-53.2-17.4-63.2-38.5l34.3-20.7c6.6 11.7 12.6 21.6 27.1 21.6 13.8 0 22.6-5.4 22.6-26.5V232.6h42.1v148.8zm99.8 0c0 40.1-25.6 63.5-58.9 63.5-33.7 0-52.9-18-62.7-38.2l34.1-19.2c6.6 12 12.6 22.6 27.3 22.6 14.5 0 21.4-7.4 21.4-18.5 0-11.7-10.8-16.5-27.7-23.2-22.6-9.1-51.5-20.2-51.5-56 0-31.5 24.3-55.8 54.8-55.8 26.1 0 45.3 12.2 55.8 33l-31.8 19.3c-6.1-11.1-14.4-16.3-24.3-16.3-11.1 0-17.7 5.7-17.7 14.7 0 10.2 7.8 14.1 23.4 20.4 24.6 10.2 55.8 22.9 55.8 55.7z" /></svg>,
        tailwind: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#38bdf8"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.201 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.537 6.182 15.176 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.712 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.537 13.382 9.176 12 6.001 12z" /></svg>,
        html5: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#E34F26"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.442.744-8.159H8.531z" /></svg>,
        css3: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#1572B6"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.442.744-8.159H8.531z" /></svg>,
        node: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#339933"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.17 14a.43.43 0 0 1-.36.21.36.36 0 0 1-.29-.14 7.23 7.23 0 0 0-1.85-2.09c-.27-.2-.3-.52-.1-.79a.53.53 0 0 1 .79-.1a.54.54 0 0 1 .21.-.41 8.24 8.24 0 0 1 2.1 2.41.4.4 0 0 1-.29.5z" /></svg>,
        express: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 1.5c-4.694 0-8.5 3.806-8.5 8.5s3.806 8.5 8.5 8.5 8.5-3.806 8.5-8.5-3.806-8.5-8.5-8.5zm3.25 10.25h-5v1.5h6.5v-3h-5v-1.5h5v-1.5h-6.5v3h5v1.5z" /></svg>,
        mongodb: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#47A248"><path d="M17.193 9.555c-1.134-4.503-3.647-7.859-5.188-9.555a.173.173 0 0 0-.252-.007C10.22 1.63 7.712 4.966 6.568 9.47 5.4 14.12 7.15 17.653 11.238 21.055a.173.173 0 0 0 .227 0c4.086-3.402 5.86-6.936 4.728-11.5zm-5.19 11.062c-2.444-2.274-3.64-4.634-3.64-7.065 0-2.43 1.196-4.79 3.64-7.065a.173.173 0 0 1 .23 0c2.443 2.274 3.64 4.634 3.64 7.065 0 2.43-1.197 4.79-3.64 7.065a.173.173 0 0 1-.23 0z" /></svg>,
        github: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>,
        figma: <svg className="w-6 h-6" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M8 24c2.21 0 4-1.79 4-4v-4H8c-2.21 0-4 1.79-4 4s1.79 4 4 4z" fill="#0AC17E" /><path d="M4 12c0-2.21 1.79-4 4-4h4v8H8c-2.21 0-4-1.79-4-4z" fill="#A259FF" /><path d="M4 4c0-2.21 1.79-4 4-4h4v8H8c-2.21 0-4-1.79-4-4z" fill="#F24E1E" /><path d="M12 0h4c2.21 0 4 1.79 4 4s-1.79 4-4 4h-4V0z" fill="#FF7262" /><path d="M12 8h4c2.21 0 4 1.79 4 4s-1.79 4-4 4h-4V8z" fill="#1ABCFE" /></svg>,
    };

    const frontendSkills = [
        { name: 'React', level: 95, icon: icons.react },
        { name: 'JavaScript', level: 92, icon: icons.js },
        { name: 'Tailwind CSS', level: 95, icon: icons.tailwind },
        { name: 'HTML5', level: 95, icon: icons.html5 },
        { name: 'CSS3', level: 94, icon: icons.css3 },
    ];

    const backendSkills = [
        { name: 'Node.js', level: 90, icon: icons.node },
        { name: 'Express', level: 91, icon: icons.express },
        { name: 'MongoDB', level: 92, icon: icons.mongodb },
    ];

    const tools = [
        { name: 'Git & GitHub', level: 93, icon: icons.github },
        { name: 'Figma', level: 90, icon: icons.figma },
    ];

    const SkillCategory = ({ title, skills, delay }) => (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.1, y: -8, transition: { duration: 0.3 } }}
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
                                <span className="text-primary">{skill.icon}</span>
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
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-dark to-transparent z-10"></div>
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-dark to-transparent z-10"></div>

                <div className="animate-marquee whitespace-nowrap flex items-center gap-12">
                    {[...frontendSkills, ...backendSkills, ...tools, ...frontendSkills, ...backendSkills, ...tools].map((skill, i) => (
                        <div key={i} className="flex items-center gap-3 px-8 py-4 bg-dark/40 border border-slate-700/30 rounded-2xl hover:border-emerald-400/50 transition-colors group cursor-pointer group">
                            <span className="text-white group-hover:scale-125 transition-transform duration-300">{skill.icon}</span>
                            <span className="text-xl font-bold text-slate-400 group-hover:text-white transition-colors">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
