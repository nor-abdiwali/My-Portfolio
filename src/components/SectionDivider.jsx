import React from 'react';
import { motion } from 'framer-motion';

const SectionDivider = ({ type = 'wave', color = '#0f172a', flip = false, glow = true }) => {
    const glowColor = "#10b981"; // Emerald Glow

    return (
        <div className={`w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''}`} style={{ backgroundColor: 'transparent' }}>
            <svg
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
                className="relative block w-full h-[60px] md:h-[100px]"
            >
                {/* Glow Filter Definition */}
                <defs>
                    <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {type === 'wave' && (
                    <>
                        <path
                            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                            fill={color}
                        />
                        {glow && (
                            <path
                                d="M0,27.35A600.21,600.21,0,0,0,321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3"
                                fill="none"
                                stroke={glowColor}
                                strokeWidth="2"
                                filter="url(#neon-glow)"
                                className="opacity-60"
                            />
                        )}
                    </>
                )}

                {type === 'slope' && (
                    <>
                        <path d="M1200 120L0 16.48V0h1200v120z" fill={color} />
                        {glow && (
                            <path
                                d="M0 16.48L1200 120"
                                fill="none"
                                stroke={glowColor}
                                strokeWidth="2"
                                filter="url(#neon-glow)"
                                className="opacity-60"
                            />
                        )}
                    </>
                )}

                {type === 'curve' && (
                    <>
                        <path
                            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                            fill={color}
                        />
                        {glow && (
                            <path
                                d="M0,46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47"
                                fill="none"
                                stroke={glowColor}
                                strokeWidth="2"
                                filter="url(#neon-glow)"
                                className="opacity-60"
                            />
                        )}
                    </>
                )}
            </svg>
        </div>
    );
};

export default SectionDivider;
