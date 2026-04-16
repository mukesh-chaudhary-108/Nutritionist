import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Sun, Moon, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDarkMode } from '../hooks/useDarkMode';

import logo from '../assets/logo.png';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [sticky, setSticky] = useState(false);
    const { isDark, toggleDarkMode } = useDarkMode();

    const handleScroll = () => {
        if (window.scrollY > 0) {
            setSticky(true);
        } else {
            setSticky(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 w-full z-40 transition-all duration-300 ${sticky
                ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md py-3'
                : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg group-hover:scale-110 transition-transform duration-300 bg-white">
                        <img src={logo} alt="Nutricraft Logo" className="w-full h-full object-contain" />
                    </div>
                    <span className="text-2xl font-bold text-[#2c312e] dark:text-white font-serif tracking-tight">
                        Nutricraft
                    </span>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-10">
                    <ul className="flex gap-8 items-center">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `text-[14px] font-semibold font-sans uppercase tracking-[0.1em] transition-colors hover:text-[#4a8c6a] ${isActive ? 'text-[#4a8c6a]' : 'text-[#2c312e] dark:text-gray-300'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-4 border-l border-gray-300 dark:border-gray-700 pl-6">
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-gray-800 transition-colors text-[#2c312e] dark:text-gray-300"
                            aria-label="Toggle Dark Mode"
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <Link
                            to="/contact"
                            className="px-8 py-3 bg-[#e28e45] hover:bg-[#c97d3a] text-white rounded-full font-bold transition-transform transform hover:-translate-y-0.5 shadow-lg shadow-orange-900/20 font-sans tracking-wide text-sm uppercase"
                        >
                            Get Started
                        </Link>
                    </div>
                </nav>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-gray-800 transition-colors text-[#2c312e] dark:text-gray-300"
                        aria-label="Toggle Dark Mode"
                    >
                        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-[#2c312e] dark:text-gray-300 hover:text-[#4a8c6a] transition-colors"
                    >
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden"
                    >
                        <ul className="flex flex-col py-6 px-6 gap-6">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <NavLink
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={({ isActive }) =>
                                            `block py-2 text-xl font-serif font-medium transition-colors ${isActive ? 'text-[#4a8c6a]' : 'text-[#2c312e] dark:text-gray-300'
                                            }`
                                        }
                                    >
                                        {link.name}
                                    </NavLink>
                                </li>
                            ))}
                            <li className="pt-6 mt-4 border-t border-gray-100 dark:border-gray-800">
                                <Link
                                    to="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="block w-full text-center py-4 bg-[#e28e45] hover:bg-[#c97d3a] text-white rounded-full font-bold font-sans uppercase tracking-widest text-sm transition-colors"
                                >
                                    Get Started
                                </Link>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
