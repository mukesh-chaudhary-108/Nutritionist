import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

const Newsletter = () => {
    return (
        <section className="py-24 lg:py-32 bg-[#4a8c6a] relative z-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#f4ece3]/10 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#1a3c2a]/20 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 bg-[#366b4f] backdrop-blur-md rounded-[3rem] p-10 md:p-16 lg:p-20 shadow-2xl overflow-hidden relative">

                    {/* Internal gradient decoration */}
                    <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#e28e45]/20 rounded-full blur-[100px] -z-10 translate-y-[-50%]"></div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 max-w-xl text-center lg:text-left z-10"
                    >
                        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#1a3c2a]/50 text-white text-sm font-bold uppercase tracking-widest mb-8 border border-white/10 shadow-sm">
                            <Mail className="w-4 h-4 text-[#e28e45]" />
                            Join the Newsletter
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-[#fdfbf7] mb-8 font-serif leading-[1.1]">
                            Weekly Health Tips <br className="hidden lg:block" />
                            <span className="italic font-light opacity-80">in your Inbox.</span>
                        </h2>
                        <p className="text-[#e8f3ec] text-lg opacity-90 font-sans leading-relaxed">
                            Join our community of over 500 subscribers and start your journey towards a healthier lifestyle today with our expert advice.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 w-full max-w-xl z-10"
                    >
                        <form action="https://api.web3forms.com/submit" method="POST" className="relative flex flex-col sm:flex-row items-center gap-4 bg-white p-3 rounded-[3rem] shadow-2xl">
                            <input type="hidden" name="access_key" value="6a82ee17-1705-478d-a867-62b83e9353cc" />
                            <input type="hidden" name="subject" value="New Newsletter Subscription!" />
                            <input type="hidden" name="from_name" value="Nutricraft Website" />

                            <input
                                type="email"
                                name="Subscriber Email"
                                placeholder="Enter your email address..."
                                className="w-full bg-transparent border-none px-8 py-5 text-[#2c312e] outline-none placeholder:text-gray-400 focus:ring-0 font-sans text-lg"
                                required
                            />
                            <button
                                type="submit"
                                className="w-full sm:w-auto px-10 py-5 bg-[#e28e45] hover:bg-[#c97d3a] text-white rounded-full font-bold uppercase tracking-widest text-sm transition-colors whitespace-nowrap shadow-lg font-sans"
                            >
                                Subscribe
                            </button>
                        </form>
                        <p className="text-sm font-sans tracking-wide text-[#e8f3ec]/80 mt-6 text-center lg:text-left">
                            We respect your privacy. Read our <a href="/privacy" className="text-white underline hover:text-[#e28e45] transition-colors">Privacy Policy</a>.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Newsletter;
