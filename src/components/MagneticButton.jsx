import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function MagneticButton({ children, className, onClick }) {
    const buttonRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const button = buttonRef.current;
        const text = textRef.current;

        // Magnetic pull strength
        const strength = 20;
        const textStrength = 10;

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = button.getBoundingClientRect();
            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);

            gsap.to(button, {
                x: x / strength,
                y: y / strength,
                duration: 0.5,
                ease: 'power3.out'
            });

            gsap.to(text, {
                x: x / textStrength,
                y: y / textStrength,
                duration: 0.5,
                ease: 'power3.out'
            });
        };

        const handleMouseLeave = () => {
            gsap.to([button, text], {
                x: 0,
                y: 0,
                duration: 1,
                ease: 'elastic.out(1, 0.3)'
            });
        };

        button.addEventListener('mousemove', handleMouseMove);
        button.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            button.removeEventListener('mousemove', handleMouseMove);
            button.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <button ref={buttonRef} className={className} onClick={onClick}>
            <span ref={textRef} style={{ display: 'inline-block', pointersEvents: 'none' }}>
                {children}
            </span>
        </button>
    );
}
