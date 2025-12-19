import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import LiveBackground from './LiveBackground';
import Footer from './Footer';
import './Layout.css';

export default function Layout() {
    return (
        <>
            <LiveBackground />
            <Navbar />
            <div className="content-wrapper">
                <Outlet />
            </div>
            <Footer />
        </>
    );
}
