import { motion } from 'framer-motion';
import { Quote, ArrowRight, ArrowLeft } from 'lucide-react';
import { useRef } from 'react';

const testimonials = [
    {
        id: 1,
        name: 'Arjun Mehta',
        role: 'Tech Lead, Bangalore',
        text: 'SNL ke saath kaam karke meri energy levels bahut badh gayi hain. Pehli baar mujhe samajh aaya ki workouts ke liye sahi nutrition kitna zaroori hai.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    },
    {
        id: 2,
        name: 'Priya Sharma',
        role: 'Marketing Manager, Mumbai',
        text: 'Mera busy schedule hone ke bawajood, SNL ka personalized plan mere liye perfect raha. 3 months mein maine 7kg lose kiya bina kisi restrictive diet ke.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    },
    {
        id: 3,
        name: 'Vikram Singh',
        role: 'Professional Athlete, Delhi',
        text: 'Post-workout recovery ke liye micronutrients optimize karna mere liye game changer raha. Sports performance mein SNL ka approach behatareen hai.',
        image: 'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    },
    {
        id: 4,
        name: 'Anjali Gupta',
        role: 'Yoga Instructor, Rishikesh',
        text: 'Plant-based diet pe transition karna mere liye bahut easy raha. SNL ne mere protein sources aur timing ko bahut achhe se manage kiya.',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    },
    {
        id: 5,
        name: 'Rajesh Khanna',
        role: 'Business Owner, Kolkata',
        text: 'SNL ke saath clinical nutrition se maine apna Diabetes manage kiya hai. Mere doctor bhi mere A1C levels dekh kar kaafi impress hain.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    },
    {
        id: 6,
        name: 'Sneha Reddy',
        role: 'IT Professional, Hyderabad',
        text: 'Last marathon mein meri fueling strategy ne bahut bada difference create kiya. SNL ki wajah se maine apna personal record break kiya.',
        image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    },
    {
        id: 7,
        name: 'Karan Verma',
        role: 'College Student, Pune',
        text: 'Studying aur intense training ko manage karna mushkil tha, lekin SNL ke meal prep ideas ne sab kuch simple bana diya. Health aur performance dono improve hui.',
        image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    }
];

const Testimonials = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = 400; // Adjust as needed
            current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="py-24 lg:py-36 bg-[#f5f0e6] dark:bg-gray-800 relative z-0 overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-10 h-[1px] bg-[#e28e45]"></span>
                            <span className="text-sm font-bold text-[#e28e45] tracking-[0.2em] font-sans uppercase">Hamari Kahaniya</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-[#2c312e] dark:text-white leading-[1.2] font-serif">
                            Read Our <span className="italic font-light text-[#4a8c6a]">Success Stories.</span>
                        </h2>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4">
                        <button
                            onClick={() => scroll('left')}
                            className="w-14 h-14 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center justify-center text-gray-500 hover:bg-[#4a8c6a] hover:text-white hover:border-[#4a8c6a] transition-all shadow-xl hover:scale-105 active:scale-95"
                        >
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="w-14 h-14 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center justify-center text-gray-500 hover:bg-[#4a8c6a] hover:text-white hover:border-[#4a8c6a] transition-all shadow-xl hover:scale-105 active:scale-95"
                        >
                            <ArrowRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Horizontal Scrollable Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-8 overflow-x-auto pb-16 no-scrollbar snap-x snap-mandatory"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="min-w-[300px] md:min-w-[400px] bg-white dark:bg-gray-900 rounded-[3rem] p-10 pt-16 mt-12 hover:-translate-y-3 transition-all duration-500 shadow-2xl shadow-gray-200/50 dark:shadow-none border border-white dark:border-gray-800 relative group snap-center"
                        >
                            <div className="absolute -top-12 left-10">
                                <div className="w-24 h-24 rounded-full border-8 border-[#f5f0e6] dark:border-gray-800 bg-white shadow-xl overflow-hidden transform group-hover:scale-110 transition-transform duration-700">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            <div className="absolute top-8 right-10">
                                <Quote className="w-12 h-12 text-[#e8f3ec] dark:text-green-900/10 transform group-hover:-rotate-12 transition-all duration-700" />
                            </div>

                            <div className="mt-4 relative z-10">
                                <p className="text-[#2c312e] dark:text-gray-300 italic text-[17px] md:text-[18px] leading-relaxed mb-8 font-serif pt-4 line-clamp-4 group-hover:line-clamp-none transition-all duration-700">
                                    "{item.text}"
                                </p>

                                <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
                                    <h4 className="font-bold text-[#2c312e] dark:text-white text-xl font-sans">{item.name}</h4>
                                    <p className="text-sm text-[#e28e45] font-black uppercase tracking-widest mt-1 font-sans">{item.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Progress Indicator Dots (Optional enhancement) */}
                <div className="mt-4 flex justify-center gap-2">
                    {testimonials.map((_, i) => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700" />
                    ))}
                </div>
            </div>

            {/* Custom Styles to hide scrollbar */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}} />
        </section>
    );
};

export default Testimonials;
