import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer glass-panel">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>Portfolio</h3>
                    <p>Crafting digital experiences with passion and precision.</p>
                </div>

                <div className="footer-section">
                    <h4>Connect</h4>
                    <div className="social-links">
                        <a href="#" className="social-link"><Github size={20} /></a>
                        <a href="#" className="social-link"><Twitter size={20} /></a>
                        <a href="#" className="social-link"><Linkedin size={20} /></a>
                        <a href="mailto:hello@example.com" className="social-link"><Mail size={20} /></a>
                    </div>
                </div>

                <div className="footer-section">
                    <h4>Status</h4>
                    <div className="status-indicator">
                        <span className="status-dot"></span>
                        <span>Available for freelance</span>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} ZeonArc. All rights reserved.</p>
            </div>
        </footer>
    );
}
