import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const [reviews, setReviews] = useState([
        {
            name: "Ibrahim Mahad",
            role: "Entrepreneur",
            text: "NOOR transforms ideas into reality! The website built for my startup was not only beautiful but extremely fast. Highly recommended.",
            avatar: "/ibrahim.jpg"
        },
        {
            name: "Abdinasir Abukar",
            role: "Product Manager",
            text: "Working with NOOR was a breeze. Professional, timely, and the code quality is top-notch. Our user engagement increased significantly.",
            avatar: "/abdinasir.jpg"
        },
        {
            name: "Abdishakur Abdullahi",
            role: "CEO, TechSom",
            text: "One of the best developers I've collaborated with. The attention to detail in the UI/UX is impressive. A true professional.",
            avatar: "/abdishakur.jpg"
        }
    ]);

    useEffect(() => {
        axios.get('https://portfolio-db-nu.vercel.app/api/testimonials')
            .then(res => {
                if (res.data && res.data.length > 0) {
                    setReviews(res.data.map(item => ({
                        name: item.name,
                        role: item.role,
                        text: item.text,
                        avatar: item.imageUrl || '/profile.jpg'
                    })));
                }
            })
            .catch(err => console.error(err));
    }, []);

    const next = () => setActiveIndex((prev) => (prev + 1) % reviews.length);
    const prev = () => setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

    useEffect(() => {
        if (reviews.length === 0) return;
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, [reviews.length]);

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto text-center relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
                    Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Testimonials</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-8"></div>
                <p className="text-slate-400 mb-16 max-w-2xl mx-auto text-lg">
                    Hear from the people who have trusted me with their digital vision.
                </p>
            </motion.div>

            <div className="relative h-[450px] md:h-[350px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, scale: 0.8, rotateY: 45, x: 100 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.8, rotateY: -45, x: -100 }}
                        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                        className="absolute w-full max-w-3xl bg-[#0f172a] p-10 md:p-12 rounded-[2.5rem] border border-slate-700/50 shadow-2xl backdrop-blur-xl group cursor-grab active:cursor-grabbing"
                    >
                        {/* Quote Mark */}
                        <div className="absolute -top-6 -left-6 w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary/40">
                            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H11.017C10.4647 13 10.017 12.5523 10.017 12V9C10.017 7.89543 10.9124 7 12.017 7H19.017C20.1216 7 21.017 7.89543 21.017 9V15C21.017 17.2091 19.2261 19 17.017 19H14.017V21ZM3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017C8.56928 16 9.017 15.5523 9.017 15V9C9.017 8.44772 8.56928 8 8.017 8H4.017C3.46472 8 3.017 8.44772 3.017 9V12C3.017 12.5523 2.56928 13 2.017 13H0.017C-0.535282 13 -1.017 12.5523 -1.017 12V9C-1.017 7.89543 0.07843 7 1.183 7H8.017C9.12157 7 10.017 7.89543 10.017 9V15C10.017 17.2091 8.22614 19 6.017 19H3.017V21Z" />
                            </svg>
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-8 text-left">
                            <div className="relative flex-shrink-0">
                                <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full"></div>
                                <img
                                    src={reviews[activeIndex].avatar}
                                    alt={reviews[activeIndex].name}
                                    className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-slate-800 shadow-2xl object-cover"
                                />
                            </div>
                            <div className="space-y-4">
                                <p className="text-xl md:text-2xl text-slate-200 font-medium leading-relaxed italic">
                                    "{reviews[activeIndex].text}"
                                </p>
                                <div>
                                    <h4 className="text-2xl font-bold text-white mb-1">{reviews[activeIndex].name}</h4>
                                    <p className="text-primary font-bold uppercase tracking-widest text-xs">{reviews[activeIndex].role}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Nav Buttons */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 md:-px-12 pointer-events-none">
                    <button
                        onClick={prev}
                        className="p-4 rounded-full bg-slate-800/50 text-white hover:bg-primary transition-all pointer-events-auto backdrop-blur-md border border-white/5"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <button
                        onClick={next}
                        className="p-4 rounded-full bg-slate-800/50 text-white hover:bg-primary transition-all pointer-events-auto backdrop-blur-md border border-white/5"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-3 mt-12">
                {reviews.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className={`h-2 rounded-full transition-all duration-300 ${activeIndex === i ? 'w-8 bg-primary' : 'w-2 bg-slate-700'}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
