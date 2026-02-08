import React, { useEffect, useRef } from 'react';

const InteractiveGrid = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let dots = [];
        const spacing = 40;
        const mouseRadius = 150;
        let mouse = { x: -1000, y: -1000 };

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initDots();
        };

        const initDots = () => {
            dots = [];
            for (let x = 0; x < canvas.width; x += spacing) {
                for (let y = 0; y < canvas.height; y += spacing) {
                    dots.push({ x, y, baseX: x, baseY: y });
                }
            }
        };

        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = 'rgba(16, 185, 129, 0.15)'; // Emerald color with transparency

            dots.forEach(dot => {
                const dx = mouse.x - dot.baseX;
                const dy = mouse.y - dot.baseY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseRadius) {
                    const force = (mouseRadius - distance) / mouseRadius;
                    const offsetX = dx * force * 0.5;
                    const offsetY = dy * force * 0.5;
                    dot.x = dot.baseX - offsetX;
                    dot.y = dot.baseY - offsetY;
                    ctx.fillStyle = 'rgba(16, 185, 129, 0.4)';
                } else {
                    dot.x = dot.baseX;
                    dot.y = dot.baseY;
                    ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
                }

                ctx.beginPath();
                ctx.arc(dot.x, dot.y, 1, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMouseMove);

        resize();
        animate();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 -z-20 pointer-events-none opacity-50"
            style={{ filter: 'blur(0.5px)' }}
        />
    );
};

export default InteractiveGrid;
