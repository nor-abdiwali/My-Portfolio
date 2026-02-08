import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-dark relative overflow-hidden">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 inline-block pb-2 border-b-4 border-primary/50">
                        About Me
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold text-white">
                            Designing the future, one pixel at a time.
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-lg">
                            I am <span className="text-accent font-bold">NOOR</span>, a creative web developer with a keen eye for aesthetics and a robust technical foundation. My journey is driven by the desire to build intuitive and engaging digital solutions that solve real-world problems.
                        </p>
                        <p className="text-gray-400 leading-relaxed text-lg">
                            I specialize in creating clean, responsive, and performance-driven applications using modern frameworks. Whether it's a complex web app or a simple portfolio, I ensure every line of code adds value.
                        </p>

                        <div className="flex gap-4 pt-4">
                            <div className="px-6 py-4 bg-secondary rounded-xl shadow-lg border border-gray-700 hover:border-primary transition-all">
                                <span className="text-3xl font-bold text-primary block">3+</span>
                                <span className="text-sm text-gray-400">Years Experience</span>
                            </div>
                            <div className="px-6 py-4 bg-secondary rounded-xl shadow-lg border border-gray-700 hover:border-accent transition-all">
                                <span className="text-3xl font-bold text-accent block">20+</span>
                                <span className="text-sm text-gray-400">Projects Done</span>
                            </div>
                        </div>
                    </div>

                    {/* Skills / Visuals */}
                    <div className="grid grid-cols-2 gap-6">
                        {['JavaScript', 'React', 'Tailwind CSS', 'Node.js', 'Git & GitHub', 'UI/UX Design'].map((skill, index) => (
                            <div key={index} className="flex flex-col items-center justify-center p-6 bg-secondary rounded-xl border border-gray-800 hover:bg-gray-800 hover:border-gray-600 transition-all shadow-md group">
                                <div className="h-12 w-12 mb-3 bg-dark rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    {/* Placeholder Icon */}
                                    <div className="w-3 h-3 bg-gradient-to-tr from-primary to-accent rounded-full"></div>
                                </div>
                                <h4 className="font-semibold text-gray-200 group-hover:text-white">{skill}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
