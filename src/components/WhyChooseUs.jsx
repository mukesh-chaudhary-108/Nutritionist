import { motion } from 'framer-motion';
import { Star, Clock, ShieldCheck, Award } from 'lucide-react';

const reasons = [
    {
        icon: <Star className="w-5 h-5 text-white" />,
        title: 'Certified Professionals',
        desc: 'Our dietitians are certified and highly experienced in clinical and holistic nutrition.'
    },
    {
        icon: <Award className="w-5 h-5 text-white" />,
        title: 'Personalized Approach',
        desc: 'Every meal plan is crafted uniquely for your body type, goals, and food preferences.'
    },
    {
        icon: <Clock className="w-5 h-5 text-white" />,
        title: '24/7 Support',
        desc: 'Get continuous guidance and answers to your questions anytime through our support channels.'
    },
    {
        icon: <ShieldCheck className="w-5 h-5 text-white" />,
        title: 'Proven Results',
        desc: 'Join thousands of happy clients who have successfully transformed their lives with us.'
    }
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 lg:py-36 bg-white dark:bg-gray-900 overflow-hidden relative border-b border-gray-100 dark:border-gray-800">
            <div className="absolute right-0 top-1/2 w-80 h-80 bg-[#f4ece3] dark:bg-orange-900/10 rounded-full blur-[100px] -z-10 translate-y-[-50%] translate-x-1/4"></div>

            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-20 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 w-full max-w-xl mx-auto lg:mx-0 order-2 lg:order-1"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-10 h-[1px] bg-[#e28e45]"></span>
                            <h2 className="text-sm font-bold text-[#e28e45] tracking-[0.2em] font-sans uppercase">Our Advantage</h2>
                        </div>

                        <h3 className="text-4xl lg:text-[3.5rem] font-bold text-[#2c312e] dark:text-white mb-6 leading-[1.2] font-serif">
                            Your Health Partner <br /><span className="italic font-light text-[#e28e45]">For Life.</span>
                        </h3>

                        <p className="text-gray-600 dark:text-gray-400 text-lg font-sans mb-12">
                            Experience a healthier transformation with our proven methodologies. We go beyond standard dieting by offering lifelong habits that actually work.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {reasons.map((reason, index) => (
                                <div key={index} className="space-y-4">
                                    <div className="w-12 h-12 bg-[#4a8c6a] rounded-full flex items-center justify-center shadow-lg shadow-green-900/20">
                                        {reason.icon}
                                    </div>
                                    <h4 className="text-xl font-serif font-bold text-[#2c312e] dark:text-white">{reason.title}</h4>
                                    <p className="text-gray-600 dark:text-gray-400 text-[15px] leading-relaxed font-sans">{reason.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 w-full relative order-1 lg:order-2"
                    >
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl mx-auto max-w-[500px] border-8 border-white dark:border-gray-800 bg-[#fdfbf7] p-4">
                            <div className="overflow-hidden rounded-[2.2rem] h-[600px]">
                                <img
                                    src="https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Healthy lifestyle"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                                />
                            </div>

                            <div className="absolute bottom-10 -left-6 bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 max-w-[280px]">
                                <p className="font-serif italic text-lg text-[#2c312e] dark:text-white mb-3">
                                    "Health is completely about the life you gain, not what you lose."
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-[1px] bg-[#4a8c6a]"></div>
                                    <p className="text-[#4a8c6a] text-sm font-bold uppercase tracking-wider font-sans">Nutricraft</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
