import { useRef, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import ThemeSlider from './ThemeSlider';
import './Navbar.css';

export default function Navbar() {
    const location = useLocation();
    const navRef = useRef(null);
    const pillRef = useRef(null);
    const [activeRect, setActiveRect] = useState(null);

    const links = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About' },
        { path: '/projects', label: 'Projects' },
        { path: '/contact', label: 'Contact' },
    ];

    // Update active pill position
    useEffect(() => {
        const activeLink = navRef.current?.querySelector('.active');
        if (activeLink && pillRef.current) {
            const { offsetLeft, offsetWidth } = activeLink;
            gsap.to(pillRef.current, {
                x: offsetLeft,
                width: offsetWidth,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)',
            });
        }
    }, [location.pathname]);

    return (
        <nav className="navbar" ref={navRef}>
            <div className="logo">Portfolio</div>
            <div className="nav-container">
                <div className="nav-pill" ref={pillRef}></div>
                <ul className="nav-links">
                    {links.map((link) => (
                        <li
                            key={link.path}
                            className={location.pathname === link.path ? 'active' : ''}
                        >
                            <Link to={link.path}>{link.label}</Link>
                        </li>
                    ))}
                </ul>
            </div>
            <ThemeSlider />
        </nav>
    );
}
