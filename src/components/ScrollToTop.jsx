import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const toggleVisibilityAndProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

            // Calculate progress percentage, making sure we don't divide by zero
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

            setScrollProgress(progress);

            if (scrollTop > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibilityAndProgress);
        // Initial call to set state correctly on component mount if already scrolled
        toggleVisibilityAndProgress();

        return () => window.removeEventListener('scroll', toggleVisibilityAndProgress);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    // SVG Circle Math
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 w-[56px] h-[56px] bg-white dark:bg-gray-800 rounded-full shadow-2xl flex items-center justify-center z-50 group border hover:border-transparent border-gray-100 dark:border-gray-700"
                    aria-label="Scroll to top"
                >
                    {/* SVG Progress Circle Wrapper */}
                    <svg className="absolute top-0 left-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 56 56">
                        {/* Background track */}
                        <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            className="text-gray-100 dark:text-gray-700"
                        />
                        {/* Progress ring colored */}
                        <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className="text-[#e28e45] transition-all duration-150 ease-out"
                        />
                    </svg>

                    {/* Inner Arrow Container */}
                    <div className="w-[42px] h-[42px] bg-[#4a8c6a] rounded-full flex items-center justify-center text-white scale-95 group-hover:scale-100 group-hover:bg-[#366b4f] transition-all duration-300 shadow-md">
                        <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;
