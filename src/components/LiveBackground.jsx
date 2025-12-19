import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function LiveBackground() {
    const canvasRef = useRef(null);
    const { themes, currentTheme } = useTheme();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let particles = [];

        // Configuration
        const particleCount = 80; // Increased from 50
        const connectionDistance = 200; // Increased from 150
        const mouseDistance = 250;

        let width = window.innerWidth;
        let height = window.innerHeight;

        // Mouse position
        const mouse = { x: null, y: null };

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            initParticles();
        };

        const handleMouseMove = (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        };

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.2; // Significantly slower (was 1)
                this.vy = (Math.random() - 0.5) * 0.2; // Significantly slower (was 1)
                this.size = Math.random() * 2 + 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Mouse interaction
                if (mouse.x != null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouseDistance) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const force = (mouseDistance - distance) / mouseDistance;
                        const directionX = forceDirectionX * force * 0.6; // Gentler repel
                        const directionY = forceDirectionY * force * 0.6;

                        this.vx -= directionX;
                        this.vy -= directionY;
                    }
                }
            }

            draw() {
                const themeColor = themes[currentTheme].primary;
                ctx.fillStyle = themeColor;
                ctx.shadowBlur = 15; // Increased glow
                ctx.shadowColor = themeColor;
                ctx.globalAlpha = 0.8; // Increased from 0.5
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        const initParticles = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            const themeColor = themes[currentTheme].primary;
            const secColor = themes[currentTheme].secondary;

            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            // Connections
            particles.forEach((a, index) => {
                for (let j = index + 1; j < particles.length; j++) {
                    const b = particles[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        ctx.beginPath();
                        // Gradient line
                        const gradient = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
                        gradient.addColorStop(0, themeColor);
                        gradient.addColorStop(1, secColor);

                        ctx.strokeStyle = gradient;
                        ctx.lineWidth = 1.5; // Thicker lines
                        ctx.globalAlpha = 1 - (distance / connectionDistance); // Keep linear fade but starts stronger due to base alpha
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        // Initialize
        handleResize();
        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, [currentTheme]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                pointerEvents: 'none',
                background: 'radial-gradient(circle at center, #111 0%, #000 100%)' // Dark vignette
            }}
        />
    );
}
