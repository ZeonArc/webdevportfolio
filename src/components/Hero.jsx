import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import MagneticButton from './MagneticButton';
import './Hero.css';

export default function Hero() {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const ctaRef = useRef(null);

    // Scramble text effect
    const scrambleText = (element, finalText) => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()';
        let iterations = 0;

        // Safety check
        if (!element) return;

        const interval = setInterval(() => {
            element.innerText = finalText
                .split('')
                .map((letter, index) => {
                    if (index < iterations) {
                        return finalText[index];
                    }
                    return chars[Math.floor(Math.random() * 26)];
                })
                .join('');

            if (iterations >= finalText.length) {
                clearInterval(interval);
            }

            iterations += 1 / 4; // Slower progress
        }, 50); // Slower interval (was 30)
    };

    // 3D Tilt Effect
    const handleTilt = (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        // Calculate rotation based on mouse position
        const x = (clientX - innerWidth / 2) / (innerWidth / 2) * 10; // Reduced from 20 to 10deg
        const y = (clientY - innerHeight / 2) / (innerHeight / 2) * 10;

        gsap.to('.hero-content', {
            rotationY: x,
            rotationX: -y,
            transformPerspective: 1000,
            duration: 2, // Slower follow
            ease: 'power2.out'
        });
    };

    useEffect(() => {
        window.addEventListener('mousemove', handleTilt);
        return () => window.removeEventListener('mousemove', handleTilt);
    }, []);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Initial animations
        tl.fromTo(titleRef.current,
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, delay: 0.5 } // Slower start
        )
            .fromTo(subtitleRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2 }, // Slower
                "-=0.5"
            )
            .fromTo(ctaRef.current,
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1 }, // Slower
                "-=0.5"
            );

        // Trigger scramble on title hover
        const title = titleRef.current;
        if (title) {
            const span = title.querySelector('.highlight');
            if (span) {
                // Initial scramble
                setTimeout(() => scrambleText(span, 'Experiences'), 1500);

                span.addEventListener('mouseenter', () => scrambleText(span, 'Experiences'));
            }
        }
    }, []);

    return (
        <section className="hero-section" ref={containerRef}>
            {/* Gradient replaced by LiveBackground, but keeping content container */}
            <div className="hero-content">
                <h1 ref={titleRef} className="hero-title">
                    Building Digital <br />
                    <span className="highlight" style={{ display: 'inline-block', minWidth: '300px' }}>Experiences</span>
                </h1>
                <p ref={subtitleRef} className="hero-subtitle">
                    Creative Developer & Designer crafting immersive web applications with focus on motion and interaction.
                </p>
                <div ref={ctaRef} className="hero-cta">
                    <MagneticButton className="btn-primary">View Work</MagneticButton>
                    <MagneticButton className="btn-secondary">Contact Me</MagneticButton>
                </div>
            </div>
        </section>
    );
}
