import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, FileText, ChevronRight, Mail, Phone, Info, Clock } from 'lucide-react';
import { contactData } from '../data/contact';

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const sections = [
        {
            icon: <Info className="w-6 h-6" />,
            title: "1. Introduction",
            content: "Welcome to SNL (Snehal Nutrition & Lifestyle). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us at our provided contact details."
        },
        {
            icon: <Eye className="w-6 h-6" />,
            title: "2. Information We Collect",
            content: "We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products and services, when participating in activities on the Website, or otherwise contacting us.",
            list: [
                "Personal Details: Name, email address, phone number, and city.",
                "Health Information: Details required to create your personalized diet plans (e.g., medical history, current diet, weight goals, physical activity levels).",
                "Technical Data: IP address, browser type, and device information to improve our website experience."
            ]
        },
        {
            icon: <FileText className="w-6 h-6" />,
            title: "3. How We Use Your Information",
            content: "We use the information we collect or receive for various business purposes, primarily to provide and improve our services to you.",
            list: [
                "To create and manage your personalized nutrition and lifestyle plans.",
                "To facilitate online consultations and handle your queries.",
                "To send you administrative information, such as plan updates or appointment reminders.",
                "To send you marketing and promotional communications (if opted-in).",
                "To ensure the security of our website and protect against fraud."
            ]
        },
        {
            icon: <Lock className="w-6 h-6" />,
            title: "4. Data Security",
            content: "We implement a variety of security measures to maintain the safety of your personal information. Your health data is stored in secured networks and is only accessible by a limited number of persons who have special access rights to such systems and are required to keep the information confidential."
        },
        {
            icon: <ShieldCheck className="w-6 h-6" />,
            title: "5. Sharing Your Data",
            content: "We do not sell, trade, or otherwise transfer your Personal Identifiable Information to outside parties. This excludes trusted third parties who assist us in operating our website and conducting our business, provided those parties agree to keep this information strictly confidential."
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950">
            {/* Premium Header */}
            <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-[#2c312e] dark:bg-black">
                {/* Decorative background Elements */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4a8c6a]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#e28e45]/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>

                <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center md:text-left"
                    >
                        <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
                            <ShieldCheck className="w-4 h-4 text-[#e28e45]" />
                            <span className="text-white/80 text-[10px] font-black uppercase tracking-[0.3em]">Privacy First</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                            Privacy <br /> <span className="italic font-light text-[#4a8c6a]">Policy.</span>
                        </h1>
                        <p className="text-white/60 text-lg md:text-xl max-w-2xl font-sans leading-relaxed">
                            Your trust is our greatest asset. Learn how we handle your personal and health data with the highest standards of security.
                        </p>

                        <div className="mt-12 flex flex-wrap items-center gap-6 justify-center md:justify-start">
                            <div className="flex items-center gap-2 text-white/40 text-xs font-black uppercase tracking-widest">
                                <Clock className="w-4 h-4" /> Last Updated: {new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24 lg:py-32 relative">
                <div className="container mx-auto px-4 md:px-8 max-w-5xl">
                    <div className="flex flex-col gap-16">

                        {/* Summary Intro */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-gray-50 dark:bg-gray-900/50 p-8 md:p-12 rounded-[2.5rem] border border-gray-100 dark:border-gray-800"
                        >
                            <h2 className="text-2xl font-serif font-bold text-[#2c312e] dark:text-white mb-4">Summary</h2>
                            <p className="text-gray-600 dark:text-gray-400 font-sans leading-relaxed">
                                At SNL, we respect your privacy. This policy aims to be transparent about the data we collect and how we use it to provide you with high-quality nutritional guidance. We never sell your data, and we take extensive measures to keep your health information private and secure.
                            </p>
                        </motion.div>

                        {/* Detailed Sections */}
                        <div className="space-y-20">
                            {sections.map((section, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                    className="relative pl-12 md:pl-20"
                                >
                                    {/* Icon Marker */}
                                    <div className="absolute left-0 top-0 w-8 h-8 md:w-12 md:h-12 bg-[#f4ece3] dark:bg-gray-800 rounded-2xl flex items-center justify-center text-[#e28e45] z-10">
                                        {section.icon}
                                    </div>
                                    {/* Vertical Line */}
                                    {idx !== sections.length - 1 && (
                                        <div className="absolute left-4 md:left-6 top-12 bottom-[-80px] w-[1px] bg-gray-100 dark:bg-gray-800"></div>
                                    )}

                                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#2c312e] dark:text-white mb-6">
                                        {section.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 font-sans text-lg leading-relaxed mb-6">
                                        {section.content}
                                    </p>

                                    {section.list && (
                                        <ul className="space-y-4">
                                            {section.list.map((item, i) => (
                                                <li key={i} className="flex gap-4 items-start text-gray-600 dark:text-gray-400 font-sans">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#4a8c6a] mt-2.5 shrink-0"></div>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Contact Info Footer for Policy */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="mt-16 p-10 md:p-16 bg-[#2c312e] rounded-[3rem] text-white text-center relative overflow-hidden shadow-2xl"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#e28e45]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

                            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Questions?</h2>
                            <p className="text-white/60 mb-10 max-w-lg mx-auto font-sans">
                                For any queries regarding your data or to request data deletion, please reach out to us at:
                            </p>

                            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                                <a href={`mailto:${contactData.email}`} className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all group">
                                    <Mail className="w-5 h-5 text-[#e28e45]" />
                                    <span className="font-bold text-sm tracking-widest uppercase">{contactData.email}</span>
                                </a>
                                <a href={`tel:${contactData.phone}`} className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all group">
                                    <Phone className="w-5 h-5 text-[#4a8c6a]" />
                                    <span className="font-bold text-sm tracking-widest uppercase text-white">{contactData.phone}</span>
                                </a>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
