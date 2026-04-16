import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import ServicesSection from '../components/ServicesSection';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Services = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Premium Page Header */}
            <section className="relative overflow-hidden bg-[#2c312e] dark:bg-black py-32 lg:py-48 flex items-center justify-center">
                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#4a8c6a]/20 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#e28e45]/15 blur-[100px] rounded-full translate-x-1/4 translate-y-1/4"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-3 mb-6 bg-white/5 backdrop-blur-sm border border-white/10 px-6 py-2 rounded-full">
                            <span className="w-8 h-[1px] bg-[#e28e45]"></span>
                            <span className="text-white/80 text-[10px] font-black uppercase tracking-[0.4em]">Our Core Services</span>
                            <span className="w-8 h-[1px] bg-[#e28e45]"></span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
                            Precision <br /><span className="italic font-light text-[#4a8c6a]">Nutrition Programs.</span>
                        </h1>
                        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-sans mt-8">
                            Explore our scientifically-backed approach to personalized wellness, from metabolic repair to performance fueling.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Sections */}
            <ServicesSection />
            <Testimonials />
            <Newsletter />
        </div>
    );
};

export default Services;
