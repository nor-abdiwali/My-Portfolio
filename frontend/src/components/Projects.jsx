import React from 'react';

const Projects = () => {
    const services = [
        { icon: '🛒', title: 'E-Commerce', desc: 'Secure, scalable, and user-friendly online stores to grow your business.' },
        { icon: '💻', title: 'Web Development', desc: 'Custom websites built with modern technologies like React and Tailwind.' },
        { icon: '🔒', title: 'Web Security', desc: 'Implementing best practices to keep your data and users safe.' },
    ];

    const projectList = [
        {
            title: 'Internet Pay',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            link: 'https://internet-pay.vercel.app'
        },
        {
            title: 'Travel Buddy',
            image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-1.2.1&auto=format&fit=crop&w=1308&q=80',
            link: 'https://travel-buddy-swart-one.vercel.app'
        },
        {
            title: 'Guess My Number',
            image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-1.2.1&auto=format&fit=crop&w=1267&q=80',
            link: 'https://guess-my-number-dun.vercel.app'
        }
    ];

    return (
        <section id="services" className="py-20 bg-white text-center">

            {/* Services Section */}
            <div className="max-w-6xl mx-auto px-4 mb-20">
                <h2 className="text-4xl font-bold uppercase mb-2 text-gray-800">Services</h2>
                <p className="text-gray-500 text-sm mb-12">I provide high-quality digital solutions tailored to your needs.</p>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <div className="bg-yellow-500 w-20 h-20 rounded-full flex items-center justify-center text-4xl text-white mb-6 shadow-lg transform hover:scale-110 transition-transform">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
                            <p className="text-gray-500 text-sm px-8 leading-relaxed">
                                Providing top-notch solutions for {service.desc.toLowerCase()} using the latest web technologies.
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Projects Section */}
            <div id="projects" className="bg-gray-50 py-20">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold uppercase mb-2 text-gray-800">Portfolio</h2>
                    <p className="text-gray-500 text-sm mb-12">Check out my latest responsive projects.</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {projectList.map((project, index) => (
                            <div key={index} className="bg-white hover:shadow-xl transition-shadow duration-300 rounded-lg overflow-hidden group">
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="block relative overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-yellow-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <span className="text-white text-lg font-bold uppercase tracking-wider border-2 border-white px-6 py-2">
                                            View Project
                                        </span>
                                    </div>
                                </a>
                                <div className="p-6 text-center">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-1">{project.title}</h3>
                                    <p className="text-gray-500 text-sm italic mb-4">Web Development</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Projects;
