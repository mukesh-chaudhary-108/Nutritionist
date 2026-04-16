import { Mail, Phone, Instagram, Linkedin, Award, BookOpen, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { contactData } from '../data/contact';
import profileimg from "../assets/image/profile.webp"
import { h1 } from 'framer-motion/client';


const Profile = () => {
    const specializations = [
        'Weight Loss Diet Plan',
        'Weight Gain Diet Plan',
        'PCOS / PCOD Diet',
        'Thyroid Diet',
        'Diabetes Diet',
        'Cholesterol Control Diet',
        'Fat Loss & Inch Loss',
        'Muscle Gain Diet',
        'Gut Health / Digestion Diet',
        'Kids Nutrition / Home Food Based',
    ];

    const services = [
        'Personalised Diet Plan',
        'Online Consultation',
        'Monthly Diet Plan',
        'Meal Planning',
        'Lifestyle Coaching',
    ];

    const workProcess = [
        { title: 'Consultation', desc: 'Understanding your health goals and lifestyle.' },
        { title: 'Customized Diet Plan', desc: 'A plan crafted exclusively for your body.' },
        { title: 'Weekly Follow-up', desc: 'Consistent tracking and adjustments.' }
    ];

    return (
        <section className="py-24 lg:py-32 bg-[#fdfbf7] dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#e8f3ec] dark:bg-green-900/10 rounded-bl-[150px] -z-10"></div>

            <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                <div className="flex flex-col lg:flex-row gap-16 items-start">

                    {/* Left Column - Image & Quick Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-5/12 lg:sticky lg:top-32"
                    >
                        <div className="relative z-10 rounded-t-full rounded-b-[40px] overflow-hidden border-8 border-white dark:border-gray-800 shadow-2xl bg-white aspect-[4/5] mb-8">
                            <img
                                src={profileimg}
                                alt="Nt. Snehal"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8 pt-20">
                                <h2 className="text-3xl font-bold text-white font-serif mb-1">Nt. Snehal</h2>
                                <p className="text-[#e28e45] font-sans font-semibold tracking-wide">Certified Nutritionist & Dietician</p>
                            </div>
                        </div>

                        {/* Contact Card */}
                        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
                            <h3 className="text-xl font-bold text-[#2c312e] dark:text-white mb-6 font-serif">Get in Touch</h3>
                            <div className="space-y-4">
                                <a href={contactData.whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-4 text-gray-600 dark:text-gray-300 hover:text-[#4a8c6a] transition-colors group">
                                    <div className="w-10 h-10 rounded-full bg-[#e8f3ec] dark:bg-gray-700 flex items-center justify-center text-[#4a8c6a] group-hover:bg-[#4a8c6a] group-hover:text-white transition-colors">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <span className="font-sans font-medium">{contactData.phone}</span>
                                </a>
                                <a href={`mailto:${contactData.email}`} className="flex items-center gap-4 text-gray-600 dark:text-gray-300 hover:text-[#e28e45] transition-colors group">
                                    <div className="w-10 h-10 rounded-full bg-[#f4ece3] dark:bg-gray-700 flex items-center justify-center text-[#e28e45] group-hover:bg-[#e28e45] group-hover:text-white transition-colors">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <span className="font-sans font-medium">{contactData.email}</span>
                                </a>
                                <div className="flex gap-4 pt-4 border-t border-gray-100 dark:border-gray-700 mt-4">
                                    <a href={contactData.socials.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-[#e28e45] hover:text-white hover:border-[#e28e45] transition-all duration-300">
                                        <Instagram className="w-5 h-5" />
                                    </a>
                                    <a href={contactData.socials.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-[#e28e45] hover:text-white hover:border-[#e28e45] transition-all duration-300">
                                        <Linkedin className="w-5 h-5 fill-current" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full lg:w-7/12"
                    >
                        {/* Intro */}
                        <div className="mb-12">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-10 h-[1px] bg-[#e28e45]"></span>
                                <h4 className="text-sm font-bold text-[#e28e45] tracking-[0.2em] font-sans uppercase">Meet Your Dietitian</h4>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#2c312e] dark:text-white leading-[1.2] mb-6 font-serif">
                                Helping you achieve a <span className="italic font-light text-[#4a8c6a]">healthy lifestyle.</span>
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 font-sans leading-relaxed">
                                I am a Certified Nutritionist & Dietician dedicated to helping people with weight loss, weight gain, and building sustainable, healthy habits that last a lifetime.
                            </p>
                        </div>

                        {/* Qualifications & Services Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                            {/* Qualifications */}
                            <div className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 shadow-xl border border-gray-100 dark:border-gray-700 hover:-translate-y-2 transition-transform duration-500">
                                <div className="w-14 h-14 rounded-2xl bg-[#e8f3ec] dark:bg-gray-700 flex items-center justify-center text-[#4a8c6a] mb-6">
                                    <Award className="w-7 h-7" />
                                </div>
                                <h3 className="text-2xl font-bold text-[#2c312e] dark:text-white mb-4 font-serif">Qualifications</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#4a8c6a] shrink-0 mt-0.5" />
                                        <span className="text-gray-600 dark:text-gray-300 font-sans">Diploma in Nutrition & Dietetics</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#4a8c6a] shrink-0 mt-0.5" />
                                        <span className="text-gray-600 dark:text-gray-300 font-sans">Certification (Nutrition & Dietetics) from AAFT</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Services */}
                            <div className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 shadow-xl border border-gray-100 dark:border-gray-700 hover:-translate-y-2 transition-transform duration-500">
                                <div className="w-14 h-14 rounded-2xl bg-[#f4ece3] dark:bg-gray-700 flex items-center justify-center text-[#e28e45] mb-6">
                                    <Star className="w-7 h-7" />
                                </div>
                                <h3 className="text-2xl font-bold text-[#2c312e] dark:text-white mb-4 font-serif">Services I Offer</h3>
                                <ul className="space-y-3">
                                    {services.map((service, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <div className="w-2 h-2 rounded-full bg-[#e28e45] shrink-0 mt-2"></div>
                                            <span className="text-gray-600 dark:text-gray-300 font-sans">{service}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Specializations List */}
                        <div className="mb-12">
                            <h3 className="text-3xl font-bold text-[#2c312e] dark:text-white mb-6 font-serif">My Specializations</h3>
                            <div className="flex flex-wrap gap-3">
                                {specializations.map((spec, idx) => (
                                    <div key={idx} className="px-5 py-2.5 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[#2c312e] dark:text-gray-300 font-sans text-sm font-medium shadow-sm hover:border-[#4a8c6a] hover:text-[#4a8c6a] transition-colors cursor-default">
                                        {spec}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Work Process */}
                        <div>
                            <h3 className="text-3xl font-bold text-[#2c312e] dark:text-white mb-8 font-serif">My Work Process</h3>
                            <div className="space-y-6">
                                {workProcess.map((step, idx) => (
                                    <div key={idx} className="flex gap-6 group">
                                        <div className="flex flex-col items-center">
                                            <div className="w-12 h-12 rounded-full bg-[#2c312e] dark:bg-gray-700 text-white flex items-center justify-center font-serif font-bold text-xl group-hover:bg-[#4a8c6a] transition-colors z-10 shrink-0">
                                                {idx + 1}
                                            </div>
                                            {idx !== workProcess.length - 1 && (
                                                <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700 mt-2"></div>
                                            )}
                                        </div>
                                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 flex-1 group-hover:-translate-y-1 transition-transform">
                                            <h4 className="text-xl font-bold text-[#2c312e] dark:text-white mb-2 font-serif">{step.title}</h4>
                                            <p className="text-gray-600 dark:text-gray-400 font-sans text-sm">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section >
    );
};

export default Profile;

