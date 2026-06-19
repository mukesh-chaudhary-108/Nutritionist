import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { contactData } from '../data/contact';
import logo from '../assets/logo2.png';

const Footer = () => {
    return (
        <footer className="bg-[#1a3c2a] dark:bg-gray-950 pt-24 pb-12 overflow-hidden border-t-[16px] border-[#e28e45]">
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20 text-[#e8f3ec]/80 font-sans tracking-wide">

                    {/* Brand Col */}
                    <div className="space-y-6 lg:col-span-1">
                        <Link to="/" className="flex items-center gap-3 group mb-8">
                            <div className="w-18 h-18 rounded-2xl overflow-hidden shadow-2xl bg-white p-1 transform group-hover:rotate-6 transition-all duration-500">
                                <img src={logo} alt="Ournutricore Logo" className="w-full h-full object-contain" />
                            </div>
                            <span className="text-3xl font-bold text-white font-serif tracking-tight">
                                Ournutricore
                            </span>
                        </Link>
                        <p className="leading-relaxed font-sans text-[15px]">
                            Empowering your wellness journey with personalized nutrition plans and expert guidance. Creating healthier lives.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <a href={contactData.socials.facebook} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#e28e45] hover:border-[#e28e45] hover:-translate-y-1 transition-all duration-300">
                                <Facebook className="w-5 h-5 fill-current" />
                            </a>
                            <a href={contactData.socials.twitter} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#e28e45] hover:border-[#e28e45] hover:-translate-y-1 transition-all duration-300">
                                <Twitter className="w-5 h-5 fill-current" />
                            </a>
                            <a href={contactData.socials.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#e28e45] hover:border-[#e28e45] hover:-translate-y-1 transition-all duration-300">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href={contactData.socials.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#e28e45] hover:border-[#e28e45] hover:-translate-y-1 transition-all duration-300">
                                <Linkedin className="w-5 h-5 fill-current" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links Col */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-white font-serif">Quick Links</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link to="/about" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">About Us</Link>
                            </li>
                            <li>
                                <Link to="/services" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Our Services</Link>
                            </li>
                            <li>
                                <Link to="/blog" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Our Journal</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Contact Us</Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Privacy Policy</Link>
                            </li>
                            <li>
                                <Link to="/faq" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">F.A.Q</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services Col */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-white font-serif">Our Services</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link to="/services" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Weight Optimization</Link>
                            </li>
                            <li>
                                <Link to="/services" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Sports Nutrition</Link>
                            </li>
                            <li>
                                <Link to="/services" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Clinical Nutrition</Link>
                            </li>
                            <li>
                                <Link to="/services" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Pediatric Health</Link>
                            </li>
                            <li>
                                <Link to="/services" className="hover:text-white hover:translate-x-2 transition-all inline-block font-sans text-[15px]">Plant-Based Plans</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Col */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-white font-serif">Contact Info</h3>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#e28e45] shrink-0 mt-0.5" />
                                <span className="font-sans text-[15px] leading-relaxed">{contactData.address.line1}<br />{contactData.address.line2}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Phone className="w-6 h-6 text-[#e28e45] shrink-0" />
                                <span className="font-sans text-[15px]">{contactData.phone}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Mail className="w-6 h-6 text-[#e28e45] shrink-0" />
                                <span className="font-sans text-[15px]">{contactData.email}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 mt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm font-sans tracking-wider opacity-60 text-center md:text-left text-[#e8f3ec]">
                        &copy; {new Date().getFullYear()} NUTRICRAFT. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex items-center gap-8">
                        <a href="#" className="text-sm font-sans tracking-wider hover:text-white opacity-60 transition-colors uppercase">Terms of Service</a>
                        <Link to="/privacy" className="text-sm font-sans tracking-wider hover:text-white opacity-60 transition-colors uppercase">Privacy Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
