import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';

const BlogSection = () => {
    // Show only the 3 most recent articles for the home page preview
    const recentBlogs = blogs.slice(0, 3);

    return (
        <section className="py-24 lg:py-36 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-10 h-[1px] bg-[#e28e45]"></span>
                            <span className="text-sm font-bold text-[#e28e45] tracking-[0.2em] font-sans uppercase">Editorial Journal</span>
                        </div>
                        <h2 className="text-4xl lg:text-[3.5rem] font-bold text-[#2c312e] dark:text-white leading-[1.2] font-serif">
                            Latest from the <br /><span className="italic font-light text-[#4a8c6a]">Nutrition Blog.</span>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-6 font-sans text-lg">
                            Expert-led articles to help you master your health through mindful nutrition and functional fitness.
                        </p>
                    </div>
                    <Link
                        to="/blog"
                        className="flex-shrink-0 px-10 py-5 bg-[#2c312e] dark:bg-white text-white dark:text-[#2c312e] hover:bg-[#4a8c6a] dark:hover:bg-[#e28e45] rounded-full font-bold font-sans tracking-widest text-xs uppercase transition-all flex items-center gap-4 shadow-2xl hover:scale-105 active:scale-95"
                    >
                        Explore All Articles <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {recentBlogs.map((blog, index) => (
                        <motion.div
                            key={blog.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.15 }}
                            className="group bg-white dark:bg-gray-900 rounded-[3rem] overflow-hidden shadow-2xl shadow-gray-200/40 dark:shadow-none border border-gray-100 dark:border-gray-800 hover:-translate-y-5 transition-all duration-700"
                        >
                            <div className="relative h-80 overflow-hidden m-5 rounded-[2.5rem]">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                <span className="absolute top-8 left-8 bg-white/95 dark:bg-gray-800 text-[#4a8c6a] text-[10px] font-black px-5 py-2.5 rounded-full uppercase tracking-widest shadow-xl border border-white/20">
                                    {blog.category}
                                </span>
                            </div>

                            <div className="p-10 pt-5 pb-12">
                                <div className="flex items-center gap-6 text-[10px] text-gray-400 dark:text-gray-500 mb-8 font-black tracking-widest uppercase font-sans">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-[#e28e45]" />
                                        {blog.date}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4 text-[#e28e45]" />
                                        {blog.author}
                                    </div>
                                </div>

                                <h3 className="text-2xl lg:text-3xl font-bold text-[#2c312e] dark:text-white mb-6 group-hover:text-[#4a8c6a] transition-colors line-clamp-2 font-serif leading-[1.1]">
                                    <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                                </h3>

                                <p className="text-gray-500 dark:text-gray-400 mb-8 line-clamp-3 font-sans text-base leading-relaxed">
                                    {blog.excerpt}
                                </p>

                                <Link
                                    to={`/blog/${blog.id}`}
                                    className="inline-flex items-center gap-4 text-[#e28e45] font-black tracking-widest uppercase text-[11px] group-hover:text-[#c97d3a] transition-all hover:gap-6"
                                >
                                    Read Article <ArrowRight className="w-5 h-5" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default BlogSection;
