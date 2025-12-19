import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';
import './Timeline.css';

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
    {
        id: 1,
        type: 'work',
        role: 'Senior Frontend Developer',
        company: 'TechFlow Solutions',
        period: '2022 - Present',
        description: 'Leading the frontend team in building scalable SaaS applications using React and Next.js.'
    },
    {
        id: 2,
        type: 'work',
        role: 'UI/UX Designer & Dev',
        company: 'Creative Studio X',
        period: '2020 - 2022',
        description: 'Designed and developed award-winning marketing websites and interactive campaigns.'
    },
    {
        id: 3,
        type: 'education',
        role: 'BS Computer Science',
        company: 'University of Innovation',
        period: '2016 - 2020',
        description: 'Focus on Human-Computer Interaction and Web Technologies.'
    }
];

export default function Timeline() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.timeline-item', {
                opacity: 0,
                x: -50,
                duration: 0.8,
                stagger: 0.3,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="timeline-container" ref={containerRef}>
            <div className="timeline-line"></div>
            {timelineData.map((item) => (
                <div key={item.id} className="timeline-item">
                    <div className="timeline-dot">
                        {item.type === 'work' ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                    </div>
                    <div className="timeline-content glass-panel">
                        <span className="timeline-date">{item.period}</span>
                        <h3>{item.role}</h3>
                        <h4>{item.company}</h4>
                        <p>{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
