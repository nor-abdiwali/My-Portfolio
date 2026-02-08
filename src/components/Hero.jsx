import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="relative flex items-center justify-center min-h-[600px] text-center text-white top-16">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 w-full h-full">
                <img
                    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                    alt="Office Workspace"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gray-900/60"></div> {/* Darker overlay for better text contrast */}
            </div>

            {/* Content */}
            <div className="relative z-10 px-4 animate-fade-in-up">
                <h2 className="text-xl md:text-2xl font-medium tracking-wider mb-4 uppercase text-yellow-500">
                    Hello, I'm
                </h2>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 font-sans">
                    NOOR
                </h1>
                <p className="max-w-xl mx-auto text-gray-200 text-lg md:text-xl mb-10 leading-relaxed">
                    A creative Web Developer & Designer. I build high-end, responsive, and accessible digital experiences.
                </p>
                <div className="flex gap-4 justify-center">
                    <a
                        href="#projects"
                        className="bg-yellow-500 text-white font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-all transform hover:-translate-y-1 shadow-lg"
                    >
                        My Works
                    </a>
                    <a
                        href="#contact"
                        className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-gray-900 transition-all transform hover:-translate-y-1"
                    >
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
