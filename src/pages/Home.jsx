import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import StatsSection from '../components/StatsSection';
import Testimonials from '../components/Testimonials';
import BlogSection from '../components/BlogSection';
import Newsletter from '../components/Newsletter';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <AboutSection />
            <ServicesSection />
            <StatsSection />
            <WhyChooseUs />
            <Testimonials />
            <BlogSection />
            <Newsletter />
        </div>
    );
};

export default Home;
