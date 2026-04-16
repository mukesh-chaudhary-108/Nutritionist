import AboutSection from '../components/AboutSection';
import Profile from '../components/Profile';
import StatsSection from '../components/StatsSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Newsletter from '../components/Newsletter';

const About = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Page Header */}
            <section className="bg-green-500 py-24 text-center pt-24">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Us</h1>
                <p className="text-green-100 text-lg max-w-2xl mx-auto">Learn more about our mission to help you live a healthier and more fulfilling life.</p>
            </section>

            <AboutSection />
            <Profile />
            <StatsSection />
            <WhyChooseUs />
            <Newsletter />
        </div>
    );
};

export default About;
