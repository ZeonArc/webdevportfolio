import Hero from '../components/Hero';
import FeaturedProjects from '../components/FeaturedProjects';

export default function Home() {
    return (
        <div className="page-container">
            <Hero />
            <FeaturedProjects />
        </div>
    )
}
