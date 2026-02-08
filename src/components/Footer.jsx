import React from 'react';
import { Link, animateScroll as scroll } from 'react-scroll';
import MagneticButton from './MagneticButton';

const Footer = () => {
    return (
        <footer className="footer-area bg-[#0a0a0f] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
            {/* Emerald Glow Background */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-0"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">

                    {/* Brand Section */}
                    <div className="md:col-span-5 space-y-8">
                        <Link
                            to="home"
                            smooth={true}
                            duration={500}
                            className="text-4xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary transition-all duration-500 cursor-pointer"
                        >
                            NOOR<span className="text-white">.</span>
                        </Link>
                        <p className="text-slate-400 text-lg leading-relaxed max-w-sm">
                            Building the future of web experiences with modern technologies and creative design. Transforming ideas into exceptional digital products.
                        </p>

                        {/* Social Icons - Magnetic Style */}
                        <div className="flex gap-4">
                            {[
                                { id: 'github', url: 'https://github.com/nor-abdiwali', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg> },
                                { id: 'facebook', url: 'https://www.facebook.com/share/1B6hgEn1jL/', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg> },
                                { id: 'tiktok', url: 'https://tiktok.com/@nor_coding', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.74.02 1.48-.04 2.96-.04 4.44-.38-.09-.77-.12-1.15-.12-1.37-.04-2.81.47-3.72 1.52-.45.5-.76 1.14-.82 1.8-.13 1.05.3 2.14 1.01 2.91.64.66 1.52 1.08 2.45 1.18.91.13 1.86-.06 2.64-.53.78-.48 1.34-1.26 1.53-2.16.15-1.05.14-2.11.14-3.17.02-4.57.01-9.14.02-13.71z" /></svg> },
                                { id: 'twitter', url: 'https://x.com/pubgneto277242', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> }
                            ].map((social) => (
                                <MagneticButton key={social.id}>
                                    <a
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:border-emerald-400/80 hover:bg-emerald-400/5 transition-all duration-300 transform shadow-lg hover:shadow-emerald-500/20"
                                    >
                                        {social.icon}
                                    </a>
                                </MagneticButton>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links Section */}
                    <div className="md:col-span-3 space-y-8">
                        <h3 className="text-white text-xl font-bold">Quick Links</h3>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Skills', 'Services', 'Projects', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={item.toLowerCase()}
                                        smooth={true}
                                        duration={500}
                                        offset={-80}
                                        className="text-slate-500 hover:text-primary transition-colors cursor-pointer relative group py-1 inline-block"
                                    >
                                        {item}
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services Section */}
                    <div className="md:col-span-4 space-y-8">
                        <h3 className="text-white text-xl font-bold">Services</h3>
                        <ul className="space-y-4">
                            {['Web Development', 'UI/UX Design', 'Full Stack Solutions'].map((service) => (
                                <li key={service} className="relative group py-1 inline-block">
                                    <span className="text-slate-500 hover:text-primary transition-colors cursor-pointer capitalize">
                                        {service}
                                    </span>
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright Bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 text-sm">
                        &copy; {new Date().getFullYear()} NOOR Portfolio. Made with using React & Tailwind CSS
                    </p>
                    <div className="flex gap-8 text-slate-500 text-sm">
                        <a href="#" className="hover:text-primary transition-colors relative group py-1">
                            Privacy Policy
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </a>
                        <a href="#" className="hover:text-primary transition-colors relative group py-1">
                            Terms of Service
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
