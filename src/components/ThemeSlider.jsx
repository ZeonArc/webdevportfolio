import { useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import gsap from 'gsap';
import './ThemeSlider.css';

export default function ThemeSlider() {
    const { currentTheme, setCurrentTheme, themes } = useTheme();
    const sliderRef = useRef(null);

    const handleThemeChange = (key) => {
        setCurrentTheme(key);

        // Animation feedback
        gsap.fromTo(`.theme-btn-${key}`,
            { scale: 0.8 },
            { scale: 1.2, duration: 0.2, yoyo: true, repeat: 1 }
        );
    };

    return (
        <div className="theme-slider" ref={sliderRef}>
            {Object.entries(themes).map(([key, theme]) => (
                <button
                    key={key}
                    className={`theme-btn theme-btn-${key} ${currentTheme === key ? 'active' : ''}`}
                    onClick={() => handleThemeChange(key)}
                    title={theme.name}
                    style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`
                    }}
                />
            ))}
        </div>
    );
}
