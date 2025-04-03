"use client";
import React, { useEffect, useRef } from 'react';

interface AnimatedBackgroundProps {
    color?: string;
    density?: number;
    speed?: number;
    className?: string;
}

interface Particle {
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
    color = 'rgba(0, 0, 0, 0.05)',
    density = 15,
    speed = 0.5,
    className = ''
}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particles = useRef<Particle[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let width: number, height: number;

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;

            const particleCount = Math.floor((width * height) / (10000 / density));

            if (particles.current.length === 0) {
                for (let i = 0; i < particleCount; i++) {
                    particles.current.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        size: Math.random() * 2 + 0.5,
                        speedX: (Math.random() - 0.5) * speed,
                        speedY: (Math.random() - 0.5) * speed
                    });
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = color;

            particles.current.forEach((particle) => {
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fill();

                particle.x += particle.speedX;
                particle.y += particle.speedY;

                if (particle.x < 0) particle.x = width;
                if (particle.x > width) particle.x = 0;
                if (particle.y < 0) particle.y = height;
                if (particle.y > height) particle.y = 0;
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        animate();

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
            particles.current = [];
        };
    }, [color, density, speed]);

    return (
        <canvas
            ref={canvasRef}
            className={`fixed top-0 left-0 w-full h-full -z-10 pointer-events-none ${className} bg-white/30 backdrop-blur-sm`}
            style={{ opacity: 0.8 }}
        />
    );
};

export default AnimatedBackground;