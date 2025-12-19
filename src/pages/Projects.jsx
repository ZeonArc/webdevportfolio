import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
    {
        id: 1,
        title: 'Neon Commerce',
        category: 'E-commerce',
        description: 'A futuristic shopping experience with 3D product previews.',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2,
        title: 'Zen Task',
        category: 'Productivity',
        description: 'Minimalist task management for deep work sessions.',
        image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3,
        title: 'Echo Social',
        category: 'Social Network',
        description: 'Real-time connection platform with audio-first interactions.',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 4,
        title: 'Data Viz Pro',
        category: 'Analytics',
        description: 'Interactive dashboard for complex data visualization.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
    }
];

export default function Projects() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.project-card', {
                y: 100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="page-container projects-page" ref={containerRef}>
            <h1 className="page-title">Selected <span className="highlight">Works</span></h1>
            <div className="projects-grid">
                {projectsData.map((project) => (
                    <div key={project.id} className="project-card">
                        <div className="card-image">
                            <img src={project.image} alt={project.title} />
                            <div className="card-overlay">
                                <button className="view-btn">View Project</button>
                            </div>
                        </div>
                        <div className="card-content">
                            <span className="card-category">{project.category}</span>
                            <h3 className="card-title">{project.title}</h3>
                            <p className="card-desc">{project.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
