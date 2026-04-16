import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { blogs } from "../data/blogs";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Calendar,
  User,
  ArrowLeft,
  Share2,
  MessageCircle,
  Clock,
  ChevronRight,
  Bookmark,
  Facebook,
  Twitter,
  Linkedin,
  List,
  UserCircle,
  Check,
} from "lucide-react";
import Newsletter from "../components/Newsletter";

const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));
  const [sidebarEmail, setSidebarEmail] = useState("");
  const [sidebarLoading, setSidebarLoading] = useState(false);
  const [sidebarMessage, setSidebarMessage] = useState(null);

  // For related posts - get 3 posts from the same category or just the first 3 excluding current
  const relatedPosts = useMemo(() => {
    return blogs
      .filter((b) => b.id !== Number(id))
      .sort(() => 0.5 - Math.random()) // Randomize
      .slice(0, 3);
  }, [id]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleSidebarSubscribe = async (e) => {
    e.preventDefault();

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!sidebarEmail.trim()) {
      setSidebarMessage({
        type: "error",
        text: "Please enter your email address",
      });
      return;
    }
    if (!emailRegex.test(sidebarEmail)) {
      setSidebarMessage({
        type: "error",
        text: "Please enter a valid email address",
      });
      return;
    }

    setSidebarLoading(true);
    setSidebarMessage(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSidebarMessage({
        type: "success",
        text: "Successfully subscribed! Check your email.",
      });
      setSidebarEmail("");

      // Clear message after 4 seconds
      setTimeout(() => setSidebarMessage(null), 4000);
    } catch (error) {
      setSidebarMessage({
        type: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      setSidebarLoading(false);
    }
  };

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-gray-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h2 className="text-4xl font-serif font-bold text-[#2c312e] dark:text-white mb-4">
            Journal Not Found
          </h2>
          <p className="text-gray-500 mb-10 font-sans max-w-sm mx-auto">
            It seems this article has been moved to our archives.
          </p>
          <Link
            to="/blog"
            className="px-10 py-4 bg-[#4a8c6a] text-white rounded-full font-bold uppercase tracking-widest text-xs shadow-2xl hover:bg-[#3d7558] transition-all inline-block"
          >
            Back to Journal
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-950 pt-28 lg:pt-36">
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-[#e28e45] origin-top-left z-[100]"
        style={{ scaleX }}
      />

      {/* Top Navigation / Breadcrumbs */}
      <div className="container mx-auto px-4 md:px-8 max-w-7xl mb-12">
        <nav className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-400">
          <Link to="/" className="hover:text-[#4a8c6a] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/blog" className="hover:text-[#4a8c6a] transition-colors">
            Blog
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-900 dark:text-white truncate max-w-[150px] md:max-w-none">
            {blog.title}
          </span>
        </nav>
      </div>

      <article className="container mx-auto px-4 md:px-8 max-w-7xl pb-24">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main Content Side */}
          <div className="lg:w-2/3">
            {/* Header Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <span className="inline-block px-4 py-1.5 bg-[#4a8c6a]/10 text-[#4a8c6a] rounded-lg text-[10px] font-black uppercase tracking-widest border border-[#4a8c6a]/20 mb-6">
                {blog.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#2c312e] dark:text-white mb-8 leading-[1.1] tracking-tight">
                {blog.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-[10px] font-black uppercase tracking-widest text-gray-500 border-y border-gray-100 dark:border-gray-800 py-6">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#e28e45]" /> {blog.author}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#e28e45]" /> {blog.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#e28e45]" /> 8 Min Read
                </div>
                <div className="flex items-center gap-2 ml-auto">
                  <Share2 className="w-4 h-4 cursor-pointer hover:text-[#4a8c6a]" />
                  <Bookmark className="w-4 h-4 cursor-pointer hover:text-[#4a8c6a]" />
                </div>
              </div>
            </motion.div>

            {/* Featured Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[300px] md:h-[500px] rounded-[2.5rem] overflow-hidden mb-16 shadow-2xl"
            >
              <img
                src={blog.image}
                alt={blog.title}
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1200";
                }}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Article Text Content */}
            <div
              className="prose prose-xl prose-stone dark:prose-invert max-w-none
                            prose-headings:font-serif prose-headings:text-[#2c312e] dark:prose-headings:text-white
                            prose-p:text-gray-600 dark:prose-p:text-gray-400 prose-p:leading-[1.8]
                            prose-blockquote:border-[#e28e45] prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-gray-900/50 prose-blockquote:p-8 prose-blockquote:rounded-2xl
                            prose-strong:text-[#4a8c6a]"
            >
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />

              <h3>The Importance of a Balanced Approach</h3>
              <p>
                Success in wellness doesn't come from extremes. Whether we're
                talking about nutrition or functional fitness, the goal is
                always sustainable longevity. Many people fall into the trap of
                fad diets or intense workout cycles that lead to burnout.
                Instead, focusing on small, micro-habits—like consistent
                hydration and mindful chewing—creates a foundation that lasts
                for decades, not just weeks.
              </p>

              <blockquote className="text-2xl font-serif italic text-[#2c312e] dark:text-white">
                "Health is not a destination, but a continuous journey of
                synchronization between your body, your environment, and your
                future self."
              </blockquote>

              <h3>Practical Implementation</h3>
              <p>
                To truly integrate these insights, one must move beyond theory
                into practice. Start by auditing your current routine. Where are
                the friction points? If you struggle with consistent meal times,
                try "anchor habits"—connecting your meal prep to an existing
                part of your day, like your morning coffee.
              </p>
              <ul>
                <li>
                  Prioritize whole, single-ingredient foods to reduce latent
                  inflammation.
                </li>
                <li>
                  Practice "earthing" or spending at least 15 minutes outdoors
                  daily.
                </li>
                <li>
                  Implement a digital sunset at least 1 hour before sleep to
                  protect your melatonin production.
                </li>
                <li>
                  Listen to your satiety signals; aim to stop eating when you
                  are 80% full.
                </li>
              </ul>
            </div>

            {/* Tags Section */}
            <div className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-wrap gap-2">
              {[
                "Health",
                "Performance",
                "Bio-optimization",
                "Wellness",
                blog.category,
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-5 py-2 bg-gray-50 dark:bg-gray-900 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-[#4a8c6a] transition-colors border border-gray-100 dark:border-gray-800"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author Bio Card */}
            <div className="mt-16 bg-gray-50 dark:bg-gray-900 p-8 md:p-12 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 border border-gray-100 dark:border-gray-800">
              <div className="w-24 h-24 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-xl overflow-hidden flex-shrink-0">
                {blog.authorImage ? (
                  <img
                    src={blog.authorImage}
                    alt={blog.author}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                ) : (
                  <UserCircle className="w-full h-full text-gray-300" />
                )}
              </div>
              <div className="text-center md:text-left">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#e28e45] mb-2">
                  Written By
                </p>
                <h4 className="text-2xl font-serif font-bold text-[#2c312e] dark:text-white mb-3">
                  {blog.author}
                </h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-lg">
                  Expert contributor specializing in functional nutrition and
                  holistic lifestyle design. Dedicated to bridging the gap
                  between clinical research and daily sustainable habits.
                </p>
                <div className="mt-4 flex justify-center md:justify-start gap-4 text-gray-400">
                  <Facebook className="w-4 h-4 hover:text-[#4a8c6a] cursor-pointer" />
                  <Twitter className="w-4 h-4 hover:text-[#4a8c6a] cursor-pointer" />
                  <Linkedin className="w-4 h-4 hover:text-[#4a8c6a] cursor-pointer" />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Recommended Side */}
          <aside className="lg:w-1/3">
            <div className="sticky top-40 space-y-12">
              {/* Table of Contents Simulation */}
              <div className="bg-white dark:bg-gray-950 p-8 border border-gray-100 dark:border-gray-800 rounded-[2rem] shadow-sm">
                <h4 className="text-sm font-black uppercase tracking-[0.2em] text-[#2c312e] dark:text-white mb-6 flex items-center gap-2">
                  <List className="w-4 h-4 text-[#e28e45]" /> In This Article
                </h4>
                <ul className="space-y-4 text-sm font-bold text-gray-400 uppercase tracking-widest">
                  <li className="text-[#4a8c6a] cursor-pointer hover:translate-x-1 transition-transform">
                    01. Introduction
                  </li>
                  <li className="cursor-pointer hover:text-[#4a8c6a] hover:translate-x-1 transition-transform">
                    02. Core Principles
                  </li>
                  <li className="cursor-pointer hover:text-[#4a8c6a] hover:translate-x-1 transition-transform">
                    03. Clinical Evidence
                  </li>
                  <li className="cursor-pointer hover:text-[#4a8c6a] hover:translate-x-1 transition-transform">
                    04. Case Studies
                  </li>
                  <li className="cursor-pointer hover:text-[#4a8c6a] hover:translate-x-1 transition-transform">
                    05. Summary
                  </li>
                </ul>
              </div>

              {/* Related Posts */}
              <div>
                <h4 className="text-sm font-black uppercase tracking-[0.2em] text-[#2c312e] dark:text-white mb-6">
                  Related Stories
                </h4>
                <div className="space-y-8">
                  {relatedPosts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.id}`}
                      className="group flex items-center gap-4"
                    >
                      <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                        <img
                          src={post.image}
                          onError={(e) => {
                            e.target.src =
                              "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=40&w=200";
                          }}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-[#e28e45] uppercase tracking-widest mb-1">
                          {post.category}
                        </p>
                        <h5 className="text-sm font-bold text-[#2c312e] dark:text-white group-hover:text-[#4a8c6a] transition-colors line-clamp-2 leading-snug">
                          {post.title}
                        </h5>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mini Newsletter in Sidebar */}
              <div className="bg-[#2c312e] p-8 rounded-[2rem] text-white">
                <h4 className="text-xl font-serif font-bold mb-4">
                  Never Miss an Entry
                </h4>
                <p className="text-white/60 text-xs mb-6 font-sans">
                  Get our curated wellness insights directly to your inbox
                  weekly.
                </p>
                <form onSubmit={handleSidebarSubscribe} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={sidebarEmail}
                    onChange={(e) => setSidebarEmail(e.target.value)}
                    disabled={sidebarLoading}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#4a8c6a] disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={sidebarLoading}
                    className="w-full bg-[#4a8c6a] py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-[#3d7558] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {sidebarLoading ? "Subscribing..." : "Subscribe"}
                  </button>
                  {sidebarMessage && (
                    <div
                      className={`p-3 rounded-lg text-xs font-semibold flex items-center gap-2 ${
                        sidebarMessage.type === "success"
                          ? "bg-green-500/20 text-green-200"
                          : "bg-red-500/20 text-red-200"
                      }`}
                    >
                      {sidebarMessage.type === "success" && (
                        <Check className="w-4 h-4" />
                      )}
                      {sidebarMessage.text}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Main Newsletter Section at Bottom */}
      <Newsletter />
    </div>
  );
};

export default BlogDetails;
