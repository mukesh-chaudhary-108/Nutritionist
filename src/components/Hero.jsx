import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Play, CheckCircle } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative bg-[#fdfbf7] dark:bg-gray-900 overflow-hidden pt-20 pb-20 lg:pt-32 lg:pb-32">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f4ece3] dark:bg-gray-800 rounded-bl-[150px] -z-10"></div>
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-500/10 dark:bg-green-500/5 rounded-full blur-3xl -z-10"></div>

            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-8">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex-1 text-center lg:text-left z-10"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-200 dark:border-green-900 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-green-600 dark:text-green-400 font-medium text-sm mb-8 uppercase tracking-widest shadow-sm">
                            <Leaf className="w-4 h-4 fill-current text-green-500" />
                            By Nt. Snehal - Certified Nutritionist
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold text-[#2c312e] dark:text-white leading-[1.1] mb-8 font-serif">
                            Transform Your <br />
                            <span className="italic font-light text-green-600 dark:text-green-400">Health & Life</span> <br />
                            Naturally.
                        </h1>

                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed">
                            Expert nutrition guidance from <span className="font-semibold text-[#2c312e] dark:text-white">Nt. Snehal</span>, a certified nutritionist & dietician dedicated to creating personalized diet plans. We help you build sustainable habits, not restrictive diets, for long-term vitality and joy.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start mb-12">
                            <Link
                                to="/contact"
                                className="w-full sm:w-auto px-10 py-4 bg-[#366b4f] hover:bg-[#2c5740] text-white rounded-full font-semibold transition-all transform hover:-translate-y-1 shadow-xl shadow-green-900/20 flex items-center justify-center gap-3 font-sans"
                            >
                                Book Consultation <ArrowRight className="w-5 h-5" />
                            </Link>
                            <button
                                className="w-full sm:w-auto px-8 py-4 bg-transparent text-[#366b4f] dark:text-white hover:text-green-700 font-semibold transition-colors flex items-center justify-center gap-3 font-sans group"
                            >
                                <span className="w-12 h-12 rounded-full border border-[#366b4f]/30 flex items-center justify-center group-hover:bg-[#366b4f] group-hover:text-white transition-all">
                                    <Play className="w-4 h-4 fill-current ml-1" />
                                </span>
                                How it works
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 border-t border-gray-200 dark:border-gray-700 pt-8">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-6 h-6 text-[#e28e45]" />
                                <span className="text-[#2c312e] dark:text-white font-medium">100% Proven Plans</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-6 h-6 text-[#e28e45]" />
                                <span className="text-[#2c312e] dark:text-white font-medium">Expert Dietitians</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 relative w-full mx-auto flex justify-center lg:justify-end pr-0 lg:pr-8"
                    >
                        <div className="relative w-full max-w-[500px]">
                            {/* Main Organic Image */}
                            <div className="relative z-10 overflow-hidden w-full aspect-[4/5] object-cover shadow-2xl organic-shape border-8 border-white dark:border-gray-800 bg-white">
                                <img
                                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Expert Dietitian"
                                    className="w-full h-full object-cover scale-105"
                                    loading="lazy"
                                />
                            </div>

                            {/* Secondary Floating Image */}
                            <motion.div
                                animate={{ y: [-15, 15, -15] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                className="absolute -left-12 bottom-20 w-48 h-48 rounded-full border-8 border-white dark:border-gray-800 overflow-hidden shadow-2xl z-20 hidden md:block"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                                    alt="Fresh salad bowl"
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>

                            {/* Floating Stats Badge */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                                className="absolute -right-6 top-32 bg-white dark:bg-gray-800 px-6 py-4 rounded-3xl shadow-xl flex items-center gap-4 border border-gray-100 dark:border-gray-700 z-20"
                            >
                                <div className="w-14 h-14 bg-[#f4ece3] dark:bg-gray-700 rounded-full flex items-center justify-center text-[#e28e45] text-2xl font-bold font-serif">
                                    2+
                                </div>
                                <div className="text-left">
                                    <p className="text-sm font-bold text-[#2c312e] dark:text-white uppercase tracking-wider">Years</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Experience</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
