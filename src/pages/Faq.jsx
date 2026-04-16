import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, MessageCircle, ArrowRight, Activity, Search } from 'lucide-react';
import { contactData } from '../data/contact';

const faqs = [
    {
        question: "What makes SNL different from other nutrition services?",
        answer: "At SNL (Snehal Nutrition & Lifestyle), we don't believe in one-size-fits-all diets. We focus on 'Bio-Individuality' – understanding that your body, lifestyle, and genetic makeup are unique. Our plans combine modern nutritional science with traditional Indian whole-food wisdom for sustainable results.",
        category: "General"
    },
    {
        question: "Will I have to eat only salads or boiled food?",
        answer: "Absolutely not! Our philosophy is centered around 'Ghar ka Khana' (home-cooked food). We create plans that include the foods you love, just prepared and timed better. We believe that if a diet isn't delicious, it isn't sustainable.",
        category: "Diets"
    },
    {
        question: "How long does it take to see results?",
        answer: "While some clients feel more energetic within the first 7-10 days, significant physical transformations typically take 8-12 weeks. Remember, we are building healthy habits for a lifetime, not looking for a 15-day quick fix.",
        category: "Results"
    },
    {
        question: "Do you provide consultations for medical conditions like PCOS or Diabetes?",
        answer: "Yes, we specialized in clinical nutrition. Dr. Snehal Singh and our team have extensive experience in managing PCOS/PCOD, Thyroid issues, Type 2 Diabetes, and Cholesterol through specific dietary protocols.",
        category: "Health"
    },
    {
        question: "Is the consultation online or in-person?",
        answer: "We offer both! We have a global client base that we consult with via Video Calls and WhatsApp. For local clients, we also offer in-person sessions at our Bangalore and Mumbai centers.",
        category: "Consultation"
    },
    {
        question: "Are supplements mandatory in your plans?",
        answer: "No. Our primary focus is always on getting your nutrition from whole, natural foods. Supplements are only recommended if blood tests show specific deficiencies that cannot be met by diet alone.",
        category: "Nutrition"
    },
    {
        question: "How do the follow-ups work?",
        answer: "We have a structured weekly follow-up system. Every week, we review your progress, manage any challenges you faced, and update your meal plan for the upcoming week based on your feedback.",
        category: "Process"
    }
];

const FaqItem = ({ faq, isOpen, toggle }) => {
    return (
        <div className={`border-b border-gray-100 dark:border-gray-800 transition-all duration-500 overflow-hidden ${isOpen ? 'bg-[#fdfbf7] dark:bg-gray-900/50' : ''}`}>
            <button
                onClick={toggle}
                className="w-full py-8 md:py-10 flex items-center justify-between text-left px-6 md:px-10 focus:outline-none group"
            >
                <div className="flex items-center gap-6">
                    <span className={`text-xs font-black uppercase tracking-widest ${isOpen ? 'text-[#e28e45]' : 'text-gray-400'} transition-colors duration-300`}>
                        {faq.category}
                    </span>
                    <h3 className={`text-xl md:text-2xl font-serif font-bold ${isOpen ? 'text-[#2c312e] dark:text-white' : 'text-gray-600 dark:text-gray-400 group-hover:text-[#4a8c6a]'} transition-colors duration-300`}>
                        {faq.question}
                    </h3>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${isOpen ? 'bg-[#e28e45] border-[#e28e45] text-white rotate-180' : 'border-gray-200 dark:border-gray-700 text-gray-400 group-hover:border-[#4a8c6a] group-hover:text-[#4a8c6a]'} transition-all duration-500 shrink-0`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                        <div className="px-6 md:px-10 pb-10 flex gap-10">
                            <div className="hidden md:block w-0.5 bg-[#e28e45]/20 rounded-full ml-4"></div>
                            <p className="text-lg text-gray-500 dark:text-gray-400 font-sans leading-relaxed max-w-3xl">
                                {faq.answer}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const Faq = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950">
            {/* Header Section */}
            <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-[#1a3c2a] dark:bg-black">
                {/* Decorative background Elements */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#e28e45]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#4a8c6a]/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>

                <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-2xl text-center lg:text-left"
                        >
                            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2 rounded-full mb-8 backdrop-blur-sm">
                                <HelpCircle className="w-4 h-4 text-[#e28e45]" />
                                <span className="text-white/80 text-[10px] font-black uppercase tracking-[0.3em]">Support Center</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
                                Got <span className="italic font-light text-[#4a8c6a]">Questions?</span> <br />
                                We Have <span className="text-[#e28e45]">Answers.</span>
                            </h1>
                            <p className="text-white/60 text-lg md:text-xl font-sans leading-relaxed">
                                Everything you need to know about our nutrition programs, process, and how we help you achieve your goals.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-2 rounded-3xl"
                        >
                            <div className="relative">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                                <input
                                    type="text"
                                    placeholder="Search your question..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-transparent border-none focus:ring-0 text-white placeholder:text-white/20 py-6 pl-16 pr-6 font-sans text-lg"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Questions Section */}
            <section className="py-24 lg:py-36">
                <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

                        {/* Sidebar - Quick Stats/Links */}
                        <div className="lg:col-span-4 hidden lg:block">
                            <div className="sticky top-32 space-y-8">
                                <div className="bg-[#f5f0e6] dark:bg-gray-900 rounded-[2.5rem] p-10">
                                    <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center text-[#4a8c6a] mb-8 shadow-sm">
                                        <Activity className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-[#2c312e] dark:text-white mb-4">Start Your Journey</h3>
                                    <p className="text-gray-500 dark:text-gray-400 font-sans text-sm leading-relaxed mb-8">
                                        Our plans are backed by science and personalized for your unique biology. Join 500+ success stories today.
                                    </p>
                                    <button className="flex items-center justify-center gap-3 w-full bg-[#2c312e] text-white py-5 rounded-2xl font-bold font-sans uppercase tracking-widest text-[12px] hover:bg-[#4a8c6a] transition-all shadow-lg active:scale-95">
                                        Book Consultation <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>

                                <div className="border border-gray-100 dark:border-gray-800 rounded-[2.5rem] p-10 flex flex-col items-center text-center">
                                    <div className="w-14 h-14 bg-[#e8f3ec] dark:bg-gray-800 rounded-full flex items-center justify-center text-[#4a8c6a] mb-6">
                                        <MessageCircle className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-xl font-serif font-bold text-[#2c312e] dark:text-white mb-2">Can't find an answer?</h4>
                                    <p className="text-gray-400 font-sans text-sm mb-6">Whatsapp us directly for a quick chat.</p>
                                    <a href={contactData.whatsappLink} target="_blank" rel="noreferrer" className="text-[#e28e45] font-bold font-sans uppercase tracking-[0.2em] text-xs hover:underline">
                                        Message Now
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Accordion List */}
                        <div className="lg:col-span-8">
                            <div className="bg-white dark:bg-gray-900/40 rounded-[3rem] border border-gray-100 dark:border-gray-800 shadow-2xl shadow-gray-200/20 dark:shadow-none overflow-hidden">
                                {filteredFaqs.length > 0 ? (
                                    filteredFaqs.map((faq, index) => (
                                        <FaqItem
                                            key={index}
                                            faq={faq}
                                            isOpen={openIndex === index}
                                            toggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                                        />
                                    ))
                                ) : (
                                    <div className="p-20 text-center">
                                        <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                                            <Search className="w-10 h-10" />
                                        </div>
                                        <h3 className="text-2xl font-serif font-bold text-gray-400">No results found</h3>
                                        <button
                                            onClick={() => setSearchQuery("")}
                                            className="text-[#e28e45] font-bold font-sans mt-4 uppercase tracking-widest text-xs"
                                        >
                                            Clear Search
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Mobile Support Card */}
                            <div className="mt-12 lg:hidden">
                                <div className="bg-[#2c312e] p-10 rounded-[2.5rem] text-white text-center">
                                    <h3 className="text-2xl font-serif font-bold mb-4">Still have questions?</h3>
                                    <p className="text-white/60 mb-8 font-sans">Reach out to our team at any time.</p>
                                    <div className="flex flex-col gap-4">
                                        <a href={`tel:${contactData.phone}`} className="flex items-center justify-center gap-3 py-4 bg-white/5 border border-white/10 rounded-2xl">
                                            {contactData.phone}
                                        </a>
                                        <a href={`mailto:${contactData.email}`} className="flex items-center justify-center gap-3 py-4 bg-white/5 border border-white/10 rounded-2xl">
                                            {contactData.email}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Faq;
