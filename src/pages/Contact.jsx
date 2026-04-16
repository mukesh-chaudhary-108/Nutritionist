import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';
import { contactData } from '../data/contact';
import { useState } from 'react';

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState("");
    const [status, setStatus] = useState(""); // "success" or "error"

    const onSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);
        setResult("Sending...");
        setStatus("");

        const formData = new FormData(event.target);
        formData.append("access_key", "6a82ee17-1705-478d-a867-62b83e9353cc");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setStatus("success");
                setResult("Message sent successfully! We will get back to you soon.");
                event.target.reset();
            } else {
                console.log("Error", data);
                setStatus("error");
                setResult(data.message || "Something went wrong. Please try again later.");
            }
        } catch (error) {
            console.log("Error", error);
            setStatus("error");
            setResult("Failed to send message. Please check your connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Page Header */}
            <section className="bg-green-500 py-24 text-center pt-24 lg:pt-32">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-4"
                >
                    Contact Us
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-green-100 text-lg max-w-2xl mx-auto px-4"
                >
                    Get in touch with us to start your transformative wellness journey.
                </motion.p>
            </section>

            <section className="py-20 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col lg:flex-row gap-16 max-w-7xl mx-auto">

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex-1 space-y-10"
                        >
                            <div>
                                <span className="text-sm font-bold text-green-500 tracking-widest uppercase mb-3 block">Get In Touch</span>
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6 font-serif">
                                    Here to Help You Grow and <span className="italic text-green-500">Thrive</span>
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 font-sans leading-relaxed">
                                    Have questions about our nutrition plans? Want to book a consultation? Feel free to reach out to us using the contact details below or send us a message.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                                    <div className="w-14 h-14 bg-green-100 dark:bg-green-900/50 text-green-500 rounded-full flex justify-center items-center shrink-0">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1 font-serif">Our Location</h4>
                                        <p className="text-gray-600 dark:text-gray-400 font-sans">{contactData.address.line1}{contactData.address.line2 ? `, ${contactData.address.line2}` : ''}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                                    <div className="w-14 h-14 bg-green-100 dark:bg-green-900/50 text-green-500 rounded-full flex justify-center items-center shrink-0">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1 font-serif">Phone Number</h4>
                                        <p className="text-gray-600 dark:text-gray-400 font-sans">{contactData.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                                    <div className="w-14 h-14 bg-green-100 dark:bg-green-900/50 text-green-500 rounded-full flex justify-center items-center shrink-0">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1 font-serif">Email Address</h4>
                                        <p className="text-gray-600 dark:text-gray-400 font-sans">{contactData.email}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex-1 bg-white dark:bg-gray-900 p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/5 dark:shadow-none border border-gray-100 dark:border-gray-800 relative"
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 font-serif">Send Us A Message</h3>

                            <form className="space-y-6" onSubmit={onSubmit}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <input type="hidden" name="from_name" value="Nutricraft Wellness Clinic" />
                                    <input type="hidden" name="subject" value="New Consultation Request" />

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 font-sans uppercase tracking-wider">First Name</label>
                                        <input type="text" name="First Name" required className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-green-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-300 text-gray-900 dark:text-white font-sans" placeholder="John" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 font-sans uppercase tracking-wider">Last Name</label>
                                        <input type="text" name="Last Name" required className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-green-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-300 text-gray-900 dark:text-white font-sans" placeholder="Doe" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 font-sans uppercase tracking-wider">Email Address</label>
                                    <input type="email" name="Email" required className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-green-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-300 text-gray-900 dark:text-white font-sans" placeholder="john@example.com" />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 font-sans uppercase tracking-wider">Mobile Number</label>
                                    <input type="tel" name="Mobile Number" required className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-green-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-300 text-gray-900 dark:text-white font-sans" placeholder="+91 00000 00000" />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 font-sans uppercase tracking-wider">Service Needed</label>
                                    <select name="Selected Service" required className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-green-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-300 text-gray-900 dark:text-white font-sans appearance-none">
                                        <option value="">Select a service</option>
                                        <option value="Weight Management">Weight Management</option>
                                        <option value="Sports Nutrition">Sports Nutrition</option>
                                        <option value="Clinical Nutrition">Clinical Nutrition</option>
                                        <option value="Pediatric Nutrition">Pediatric Nutrition</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 font-sans uppercase tracking-wider">Your Message</label>
                                    <textarea name="Message Content" required rows="4" className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-green-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-300 text-gray-900 dark:text-white font-sans resize-none" placeholder="How can we help you?"></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-5 bg-[#366b4f] hover:bg-[#2c5740] disabled:bg-gray-400 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-green-900/10 active:scale-[0.98]"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message <Send className="w-5 h-5" />
                                        </>
                                    )}
                                </button>

                                {result && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`mt-4 p-4 rounded-2xl flex items-center gap-3 text-sm font-medium ${status === "success"
                                            ? "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                            : "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                            }`}
                                    >
                                        {status === "success" && <CheckCircle className="w-5 h-5 shrink-0" />}
                                        {result}
                                    </motion.div>
                                )}
                            </form>
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
