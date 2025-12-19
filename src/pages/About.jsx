import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Palette, Code, Terminal, Cpu, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Timeline from '../components/Timeline';
import MagneticButton from '../components/MagneticButton';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const skillsData = {
    frontend: ["React", "Next.js", "GSAP", "Three.js", "TailwindCSS", "TypeScript"],
    backend: ["Node.js", "Express", "PostgreSQL", "Firebase", "GraphQL"],
    tools: ["Git", "Docker", "Figma", "Jest", "Vercel"]
};

const certifications = [
    {
        displayDate: "2023",
        title: "AWS Certified Developer",
        issuer: "Amazon Web Services",
        link: "#"
    },
    {
        displayDate: "2022",
        title: "Meta Frontend Developer",
        issuer: "Coursera",
        link: "#"
    },
    {
        displayDate: "2021",
        title: "Google UX Design",
        issuer: "Google",
        link: "#"
    }
];

export default function About() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header Animation
            gsap.from('.about-title', { y: 50, opacity: 0, duration: 1, ease: 'power3.out' });
            gsap.from('.about-bio', { y: 30, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' });
            gsap.from('.social-actions a', {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                delay: 0.4,
                ease: 'back.out(1.7)'
            });

            // Categories
            gsap.from('.skill-category', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: '.skills-section',
                    start: 'top 80%',
                }
            });

            // Certifications
            gsap.from('.cert-card', {
                scale: 0.9,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: '.certifications-section',
                    start: 'top 80%',
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="page-container about-page" ref={containerRef}>

            {/* Resume Header */}
            <div className="about-header">
                <h1 className="about-title">Zeon <span className="highlight">Arc</span></h1>
                <h2 className="role-title">Senior Creative Developer</h2>
                <p className="about-bio">
                    Building digital products with a focus on motion, interactivity, and user experience.
                    Transforms complex problems into simple, beautiful, and intuitive designs.
                </p>

                <div className="social-actions">
                    <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon"><Github size={24} /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon"><Linkedin size={24} /></a>
                    <a href="mailto:hello@example.com" className="social-icon"><Mail size={24} /></a>
                </div>

                <div className="resume-actions">
                    <MagneticButton className="btn-primary" onClick={() => window.open('/resume.pdf', '_blank')}>
                        <Download size={18} style={{ marginRight: '0.5rem' }} /> Download CV
                    </MagneticButton>
                </div>
            </div>

            <div className="main-content-grid">
                {/* Left Column: Timeline */}
                <div className="left-col">
                    <div className="section-block">
                        <h3 className="section-title">Experience & Education</h3>
                        <Timeline />
                    </div>
                </div>

                {/* Right Column: Skills & Certs */}
                <div className="right-col">

                    <div className="section-block skills-section">
                        <h3 className="section-title">Technical Skills</h3>

                        <div className="skill-category">
                            <h4>Frontend</h4>
                            <div className="tags-wrapper">
                                {skillsData.frontend.map(s => <span key={s} className="skill-tag">{s}</span>)}
                            </div>
                        </div>

                        <div className="skill-category">
                            <h4>Backend</h4>
                            <div className="tags-wrapper">
                                {skillsData.backend.map(s => <span key={s} className="skill-tag">{s}</span>)}
                            </div>
                        </div>

                        <div className="skill-category">
                            <h4>Tools</h4>
                            <div className="tags-wrapper">
                                {skillsData.tools.map(s => <span key={s} className="skill-tag">{s}</span>)}
                            </div>
                        </div>
                    </div>

                    <div className="section-block certifications-section">
                        <h3 className="section-title">Certifications</h3>
                        <div className="certs-grid">
                            {certifications.map((cert, i) => (
                                <div key={i} className="cert-card glass-panel">
                                    <div className="cert-header">
                                        <h5>{cert.title}</h5>
                                        <a href={cert.link} className="cert-link"><ExternalLink size={16} /></a>
                                    </div>
                                    <span className="cert-issuer">{cert.issuer}</span>
                                    <span className="cert-date">{cert.displayDate}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}
