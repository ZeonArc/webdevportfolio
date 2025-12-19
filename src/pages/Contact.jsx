import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Contact.css';

export default function Contact() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-title', { y: 50, opacity: 0, duration: 1, ease: 'power3.out' });
            gsap.from('.contact-info-item', {
                x: -50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                delay: 0.3,
                ease: 'power3.out'
            });
            gsap.from('.form-group', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                delay: 0.6,
                ease: 'power3.out'
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent (Demo)!');
    };

    return (
        <div className="page-container contact-page" ref={containerRef}>
            <h1 className="contact-title">Get in <span className="highlight">Touch</span></h1>

            <div className="contact-grid">
                <div className="contact-info">
                    <h3>Let's Talk</h3>
                    <p className="contact-desc">
                        Have a project in mind or just want to say hi?
                        Feel free to reach out. I'm always open to discussing new projects,
                        creative ideas or opportunities to be part of your visions.
                    </p>

                    <div className="contact-details">
                        <div className="contact-info-item">
                            <Mail className="icon" />
                            <span>hello@example.com</span>
                        </div>
                        <div className="contact-info-item">
                            <Phone className="icon" />
                            <span>+1 (555) 123-4567</span>
                        </div>
                        <div className="contact-info-item">
                            <MapPin className="icon" />
                            <span>San Francisco, CA</span>
                        </div>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="John Doe" required />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="john@example.com" required />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea placeholder="Tell me about your project..." rows="5" required></textarea>
                    </div>
                    <button type="submit" className="submit-btn form-group">Send Message</button>
                </form>
            </div>
        </div>
    );
}
