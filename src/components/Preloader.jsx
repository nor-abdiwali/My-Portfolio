import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2500); // 2.5 seconds loading time for the animation

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        y: -1000,
                        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
                    }}
                    className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-dark"
                >
                    <div className="relative flex flex-col items-center">
                        {/* Glowing Logo Text */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-6xl font-black mb-8 tracking-tighter"
                        >
                            <span className="text-white">NOOR</span>
                            <span className="text-primary">.</span>
                        </motion.h1>

                        {/* Reduced Loading indicator */}
                        <div className="flex gap-1 mt-4">
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                                    className="w-2 h-2 bg-primary rounded-full"
                                />
                            ))}
                        </div>

                        {/* Status Text Roles */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="mt-4 text-slate-500 text-xs font-bold uppercase tracking-[0.3em]"
                        >
                            Initializing Portfolio
                        </motion.p>
                    </div>

                    {/* Decorative Background Glow */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
