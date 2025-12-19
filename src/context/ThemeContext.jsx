import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const themes = {
    cyber: {
        primary: '#8b5cf6',
        secondary: '#ec4899',
        name: 'Cyber'
    },
    ocean: {
        primary: '#0ea5e9',
        secondary: '#2dd4bf',
        name: 'Ocean'
    },
    sunset: {
        primary: '#f97316',
        secondary: '#e11d48',
        name: 'Sunset'
    },
    forest: {
        primary: '#22c55e',
        secondary: '#84cc16',
        name: 'Forest'
    }
};

export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState('cyber');

    useEffect(() => {
        const theme = themes[currentTheme];
        const root = document.documentElement;

        root.style.setProperty('--accent-primary', theme.primary);
        root.style.setProperty('--accent-secondary', theme.secondary);

        // Allow transition
        root.style.setProperty('transition', '--accent-primary 0.5s ease, --accent-secondary 0.5s ease');
    }, [currentTheme]);

    return (
        <ThemeContext.Provider value={{ currentTheme, setCurrentTheme, themes }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
