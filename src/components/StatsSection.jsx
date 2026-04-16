import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Award, Smile, Coffee } from 'lucide-react';
import CountUp from './CountUp';

const stats = [
    { id: 1, label: 'Happy Clients', value: 500, suffix: '+', icon: <Smile className="w-8 h-8" /> },
    { id: 2, label: 'Diet Plans', value: 1000, suffix: '+', icon: <Coffee className="w-8 h-8" /> },
    { id: 3, label: 'Years of Experience', value: 2, suffix: '+', icon: <Users className="w-8 h-8" /> },
    { id: 4, label: 'Awards Won', value: 5, suffix: '', icon: <Award className="w-8 h-8" /> },
];

const StatsSection = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.3 });

    return (
        <section className="bg-[#1a3c2a] py-24 text-white relative z-0 border-t border-[#4a8c6a]/30" ref={ref}>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 gap-x-8 md:divide-x divide-white/10">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: index * 0.1 }}
                            className={`flex flex-col items-center justify-center text-center px-4 ${index !== 0 ? 'md:pl-12' : ''}`}
                        >
                            <div className="bg-[#4a8c6a]/20 p-5 rounded-[2rem] text-[#e28e45] mb-6 shadow-inner transform -rotate-3">
                                {stat.icon}
                            </div>
                            <h3 className="text-5xl md:text-6xl font-bold mb-3 font-serif tracking-tight text-white drop-shadow-md">
                                {inView ? <CountUp end={stat.value} duration={2.5} /> : '0'}
                                <span className="text-[#4a8c6a] ml-1">{stat.suffix}</span>
                            </h3>
                            <p className="text-[#e8f3ec] opacity-80 font-sans tracking-[0.2em] text-sm uppercase">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
