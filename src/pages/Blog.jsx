import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, ArrowRight, Search, Filter, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import Newsletter from '../components/Newsletter';

const Blog = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const blogsPerPage = 6;

    // Scroll to top when page changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentPage]);

    const categories = ['All', ...new Set(blogs.map(blog => blog.category))];

    // Filtering Logic
    const filteredBlogs = useMemo(() => {
        return blogs.filter(blog => {
            const titleMatch = blog.title.toLowerCase().includes(searchQuery.toLowerCase());
            const excerptMatch = blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
            const categoryMatch = selectedCategory === 'All' || blog.category === selectedCategory;
            return (titleMatch || excerptMatch) && categoryMatch;
        });
    }, [searchQuery, selectedCategory]);

    // Pagination Logic
    const indexOfLastBlog = currentPage * blogsPerPage;
    const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
    const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);
    const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 lg:pt-28">
            {/* Elegant Page Header */}
            <section className="relative py-20 lg:py-32 overflow-hidden bg-[#2c312e] dark:bg-black">
                {/* Visual accents */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#4a8c6a]/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#e28e45]/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

                <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
                            <BookOpen className="w-4 h-4 text-[#e28e45]" />
                            <span className="text-white/80 text-[10px] font-bold uppercase tracking-[0.3em]">The Journal</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                            Latest Articles & <br /><span className="italic font-light text-[#4a8c6a]">Insights.</span>
                        </h1>
                        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-sans leading-relaxed">
                            Dive deep into our collection of well-researched articles on holistic nutrition, fitness science, and sustainable healthy living.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Sticky Filter Bar */}
            <section className="sticky top-[80px] z-30 py-6 bg-white/90 dark:bg-gray-950/90 backdrop-blur-2xl border-b border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                        {/* Search Input */}
                        <div className="relative w-full lg:max-w-md group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#4a8c6a] transition-colors" />
                            <input
                                type="text"
                                placeholder="Search our journal..."
                                value={searchQuery}
                                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                                className="w-full pl-12 pr-6 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4a8c6a]/20 focus:border-[#4a8c6a] transition-all font-sans text-sm"
                            />
                        </div>

                        {/* Category Buttons */}
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#e28e45] mr-2 bg-gray-50 dark:bg-gray-900 px-3 py-2 rounded-lg">
                                <Filter className="w-3 h-3" /> Categories
                            </div>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                                    className={`px-5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 border ${selectedCategory === cat
                                        ? 'bg-[#4a8c6a] text-white border-[#4a8c6a] shadow-lg shadow-[#4a8c6a]/30'
                                        : 'bg-white dark:bg-gray-900 text-gray-500 hover:border-[#4a8c6a] hover:text-[#4a8c6a] border-gray-100 dark:border-gray-800'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Articles Grid Section */}
            <section className="py-20 flex-grow">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    {/* Meta Stats */}
                    <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-gray-500 dark:text-gray-400 font-sans text-sm">
                            Showing <span className="font-bold text-[#2c312e] dark:text-white">{currentBlogs.length}</span> of <span className="font-bold text-[#2c312e] dark:text-white">{filteredBlogs.length}</span> entries
                        </p>
                        {searchQuery && (
                            <button onClick={() => setSearchQuery('')} className="text-xs font-black uppercase tracking-widest text-[#e28e45] hover:opacity-70">
                                Reset Search
                            </button>
                        )}
                    </div>

                    {/* The Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <AnimatePresence mode='popLayout'>
                            {currentBlogs.map((blog, idx) => (
                                <motion.article
                                    key={blog.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                                    className="group flex flex-col h-full bg-white dark:bg-gray-900 rounded-[2rem] overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-2xl hover:shadow-[#4a8c6a]/10 hover:-translate-y-2 transition-all duration-500"
                                >
                                    <div className="relative h-64 overflow-hidden m-3 rounded-[1.5rem]">
                                        <img
                                            src={blog.image}
                                            alt={blog.title}
                                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=60&w=800'; }}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                        <span className="absolute top-5 left-5 px-4 py-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-[#4a8c6a] shadow-sm border border-white/20">
                                            {blog.category}
                                        </span>
                                    </div>

                                    <div className="p-8 pt-4 flex flex-col flex-grow">
                                        <div className="flex items-center gap-5 mb-6">
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                                                <Calendar className="w-3.5 h-3.5 text-[#e28e45]" />
                                                {blog.date}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                                                <User className="w-3.5 h-3.5 text-[#e28e45]" />
                                                {blog.author}
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-serif font-bold text-[#2c312e] dark:text-white mb-4 line-clamp-2 leading-tight group-hover:text-[#4a8c6a] transition-colors">
                                            <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                                        </h3>

                                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-8 line-clamp-3 font-sans flex-grow">
                                            {blog.excerpt}
                                        </p>

                                        <Link
                                            to={`/blog/${blog.id}`}
                                            className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-[#e28e45] group-hover:text-[#c97d3a] group-hover:gap-5 transition-all duration-300"
                                        >
                                            Read More <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* No Results Message */}
                    {currentBlogs.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="py-60 text-center"
                        >
                            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search className="w-8 h-8 text-gray-300" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-[#2c312e] dark:text-white mb-2">No matching articles found</h3>
                            <p className="text-gray-500 font-sans">Try different keywords or browse all categories.</p>
                        </motion.div>
                    )}

                    {/* Sophisticated Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-20 flex items-center justify-center gap-3">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="w-12 h-12 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#4a8c6a] hover:text-white hover:border-[#4a8c6a] transition-all disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-gray-400"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>

                            <div className="flex gap-2">
                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i + 1}
                                        onClick={() => handlePageChange(i + 1)}
                                        className={`w-12 h-12 rounded-xl text-xs font-bold transition-all ${currentPage === i + 1
                                            ? 'bg-[#2c312e] dark:bg-white text-white dark:text-[#2c312e] shadow-xl'
                                            : 'bg-white dark:bg-gray-900 text-gray-500 border border-gray-100 dark:border-gray-800 hover:border-[#4a8c6a] hover:text-[#4a8c6a]'
                                            }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="w-12 h-12 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#4a8c6a] hover:text-white hover:border-[#4a8c6a] transition-all disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-gray-400"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <Newsletter />
        </div>
    );
};

export default Blog;
