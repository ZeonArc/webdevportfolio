import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import './FeaturedProjects.css';

gsap.registerPlugin(ScrollTrigger);

const featured = [
    {
        id: 1,
        title: 'Neon Commerce',
        category: 'E-commerce',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3,
        title: 'Echo Social',
        category: 'Social Network',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800'
    }
];

export default function FeaturedProjects() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.featured-card', {
                y: 100,
                opacity: 0,
                duration: 1.2, // Slower
                stagger: 0.3, // More gap
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="featured-section glass-panel" ref={sectionRef}>
            <div className="featured-header">
                <h2>Featured Works</h2>
                <Link to="/projects" className="view-all-link">
                    View All <ArrowRight size={16} />
                </Link>
            </div>
            <div className="featured-grid">
                {featured.map((project) => (
                    <div key={project.id} className="featured-card">
                        <div className="featured-image">
                            <img src={project.image} alt={project.title} />
                        </div>
                        <div className="featured-info">
                            <span>{project.category}</span>
                            <h3>{project.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
