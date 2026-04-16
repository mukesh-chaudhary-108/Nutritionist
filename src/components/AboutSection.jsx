import { motion } from 'framer-motion';
import { Target, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutSection = () => {
    return (
        <section className="py-24 lg:py-36 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 overflow-hidden relative">
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#e8f3ec] dark:bg-green-900/10 rounded-full blur-[80px] -z-10 translate-y-[-50%]"></div>

            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-20">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 relative w-full"
                    >
                        <div className="relative max-w-lg mx-auto lg:mx-0">
                            {/* Main Image */}
                            <div className="relative z-10 rounded-t-full rounded-b-[40px] overflow-hidden border-8 border-white dark:border-gray-800 shadow-2xl bg-white aspect-[3/4]">
                                <img
                                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Lead Dietitian"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Overlapping small image */}
                            <motion.div
                                animate={{ y: [-10, 10, -10] }}
                                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute -right-8 top-1/4 w-48 h-48 rounded-full overflow-hidden border-8 border-white dark:border-gray-800 shadow-xl z-20 hidden md:block"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                                    alt="Fresh food ingredients"
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>

                            {/* Decorative elements */}
                            <div className="absolute -bottom-6 -left-6 z-20 bg-[#f4ece3] dark:bg-gray-800 p-6 rounded-3xl shadow-xl flex items-center justify-center border border-white dark:border-gray-700">
                                <div className="text-center">
                                    <h4 className="text-3xl font-serif font-bold text-[#e28e45]">25+</h4>
                                    <p className="text-sm font-sans font-bold text-[#2c312e] dark:text-gray-300 uppercase tracking-wider mt-1">Awards</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 max-w-xl mx-auto lg:mx-0"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-10 h-[1px] bg-[#e28e45]"></span>
                            <h2 className="text-sm font-bold text-[#e28e45] tracking-[0.2em] font-sans uppercase">About Nutricraft</h2>
                        </div>

                        <h3 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-[#2c312e] dark:text-white mb-8 leading-[1.2] font-serif">
                            Cultivating Health <br /> <span className="italic font-light text-[#4a8c6a]">From the Roots</span> Up.
                        </h3>

                        <p className="text-[#2c312e] opacity-80 dark:text-gray-400 mb-10 text-lg leading-[1.8] font-sans">
                            We transcend traditional diet regimes. By focusing on whole foods, lifestyle balance, and personalized biology, our expert nutritionists guide you toward a naturally vibrant life.
                        </p>

                        <div className="space-y-8 mb-12">
                            <div className="flex items-start gap-6 group">
                                <div className="w-16 h-16 bg-[#e8f3ec] dark:bg-gray-800 flex items-center justify-center rounded-t-[24px] rounded-br-[24px] rounded-bl-[8px] shrink-0 text-[#4a8c6a] group-hover:bg-[#4a8c6a] group-hover:text-white transition-colors duration-500">
                                    <Target className="w-7 h-7" />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-serif text-[#2c312e] dark:text-white mb-2">Tailored Nutrition</h4>
                                    <p className="text-gray-600 dark:text-gray-400 font-sans leading-relaxed text-sm">Every body is unique. We analyze your requirements to create a roadmap designed exclusively for you.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="w-16 h-16 bg-[#f4ece3] dark:bg-gray-800 flex items-center justify-center rounded-t-[24px] rounded-bl-[24px] rounded-br-[8px] shrink-0 text-[#e28e45] group-hover:bg-[#e28e45] group-hover:text-white transition-colors duration-500">
                                    <Heart className="w-7 h-7" />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-serif text-[#2c312e] dark:text-white mb-2">Holistic Healing</h4>
                                    <p className="text-gray-600 dark:text-gray-400 font-sans leading-relaxed text-sm">We combine nutritional science with wellness practices to heal your body, mind, and spirit.</p>
                                </div>
                            </div>
                        </div>

                        <Link
                            to="/about"
                            className="inline-flex items-center justify-center gap-3 text-white bg-[#2c312e] dark:bg-white dark:text-gray-900 hover:bg-[#4a8c6a] dark:hover:bg-[#4a8c6a] dark:hover:text-white px-10 py-4 rounded-full font-bold font-sans uppercase tracking-widest text-sm transition-all shadow-lg hover:-translate-y-1"
                        >
                            Learn Our Story <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;
