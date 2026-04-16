import { motion } from 'framer-motion';
import { Leaf, Apple, Dumbbell, Stethoscope, Baby, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../data/services';

const iconMap = {
    'Apple': Apple,
    'Dumbbell': Dumbbell,
    'Stethoscope': Stethoscope,
    'Baby': Baby,
    'Leaf': Leaf,
};

const ServicesSection = () => {
    return (
        <section className="py-24 lg:py-36 bg-[#fdfbf7] dark:bg-gray-800 relative z-0 border-b border-gray-100 dark:border-gray-800">
            <div className="container mx-auto px-4 md:px-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end max-w-6xl mx-auto mb-20 gap-8">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-10 h-[1px] bg-[#e28e45]"></span>
                            <span className="text-sm font-bold text-[#e28e45] tracking-[0.2em] font-sans uppercase">Our Offerings</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-[#2c312e] dark:text-white leading-[1.2] font-serif">
                            Personalized Programs <br />
                            <span className="italic font-light text-[#4a8c6a]">For Your Wellness.</span>
                        </h2>
                    </div>
                    <Link
                        to="/services"
                        className="flex-shrink-0 inline-flex items-center gap-3 text-[#2c312e] dark:text-gray-300 font-bold font-sans uppercase tracking-[0.1em] text-sm hover:text-[#4a8c6a] transition-colors group"
                    >
                        All Services <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {services.map((service, index) => {
                        const IconComponent = iconMap[service.icon] || Apple;
                        return (
                            <Link key={service.id} to={`/services/${service.id}`} className="block">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    className="group bg-white dark:bg-gray-900 rounded-[2rem] p-10 hover:-translate-y-3 transition-transform duration-500 shadow-xl shadow-gray-200/40 dark:shadow-none border border-gray-100 dark:border-gray-700 h-full relative overflow-hidden"
                                >
                                    <div className={`w-20 h-20 rounded-[1.5rem] ${service.color.split(' ')[0]} flex items-center justify-center mb-8 shadow-sm transform group-hover:rotate-6 transition-transform duration-500`}>
                                        <IconComponent className={`w-8 h-8 ${service.color.split(' ')[1]}`} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-[#2c312e] dark:text-white mb-5 font-serif group-hover:text-[#4a8c6a] transition-colors leading-tight">
                                        {service.title}
                                    </h3>

                                    <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed font-sans text-[15px]">
                                        {service.desc}
                                    </p>

                                    <div className="mt-auto inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#e28e45] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                        Learn More <ArrowUpRight className="w-4 h-4" />
                                    </div>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default ServicesSection;
