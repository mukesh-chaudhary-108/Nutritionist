import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { services } from "../data/services";
import { motion } from "framer-motion";
import {
  Apple,
  Dumbbell,
  Stethoscope,
  Baby,
  Leaf,
  CheckCircle2,
  ArrowRight,
  Clock,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  MessageSquare,
} from "lucide-react";
import Newsletter from "../components/Newsletter";

const iconMap = {
  Apple: Apple,
  Dumbbell: Dumbbell,
  Stethoscope: Stethoscope,
  Baby: Baby,
  Leaf: Leaf,
};

const ServiceDetails = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <h2 className="text-3xl font-serif font-bold text-[#2c312e] dark:text-white mb-4">
            Service Not Found
          </h2>
          <Link
            to="/services"
            className="text-[#4a8c6a] font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const IconComponent = iconMap[service.icon] || Apple;

  return (
    <div className="bg-white dark:bg-gray-950 pt-20 lg:pt-28">
      {/* Immersive Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2c312e] via-[#2c312e]/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <nav className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-[#e28e45] mb-8">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3" />
              <Link
                to="/services"
                className="hover:text-white transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-white">{service.title}</span>
            </nav>

            <div
              className={`inline-flex items-center justify-center p-4 rounded-2xl mb-8 ${service.color.split(" ")[0]} bg-opacity-20 backdrop-blur-md border border-white/10`}
            >
              <IconComponent
                className={`w-8 h-8 ${service.color.split(" ")[1]}`}
              />
            </div>

            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
              {service.title.split(" ")[0]} <br />
              <span className="italic font-light text-[#4a8c6a]">
                {service.title.split(" ").slice(1).join(" ")}
              </span>
            </h1>

            <p className="text-white/70 text-lg md:text-xl font-sans leading-relaxed max-w-xl">
              {service.desc}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 lg:py-36 relative">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Left Side: Long Content */}
            <div className="lg:w-2/3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="prose prose-xl prose-stone dark:prose-invert max-w-none
                                    prose-headings:font-serif prose-headings:text-[#2c312e] dark:prose-headings:text-white
                                    prose-p:text-gray-600 dark:prose-p:text-gray-400 prose-p:leading-relaxed
                                    prose-strong:text-[#4a8c6a] prose-li:text-gray-600 dark:prose-li:text-gray-400"
              >
                <div dangerouslySetInnerHTML={{ __html: service.content }} />
              </motion.div>

              {/* The 3-Step Process Visual */}
              <div className="mt-24">
                <h3 className="text-3xl font-serif font-bold text-[#2c312e] dark:text-white mb-16">
                  The SNL Approach
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {service.process.map((p, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.2 }}
                      className="relative p-10 bg-gray-50 dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800"
                    >
                      <span className="absolute -top-6 left-10 text-5xl font-serif font-black text-[#e28e45]/20 italic">
                        {p.step}
                      </span>
                      <h4 className="text-xl font-bold text-[#2c312e] dark:text-white mb-4 mt-4">
                        {p.title}
                      </h4>
                      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                        {p.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Sidebar */}
            <aside className="lg:w-1/3">
              <div className="sticky top-40 space-y-10">
                {/* Benefits Card */}
                <div className="bg-[#2c312e] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#4a8c6a]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <h4 className="text-xl font-serif font-bold mb-8 flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-[#e28e45]" /> Key
                    Benefits
                  </h4>
                  <ul className="space-y-6">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex gap-4 group">
                        <div className="w-6 h-6 rounded-full bg-[#4a8c6a]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4a8c6a] transition-colors">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#4a8c6a] group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-white/80 text-sm font-sans leading-snug">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to Action Card */}
                <div className="bg-gray-50 dark:bg-gray-900 p-10 rounded-[3rem] border border-gray-100 dark:border-gray-800 text-center">
                  <div className="w-16 h-16 bg-[#e28e45]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-8 h-8 text-[#e28e45]" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-[#2c312e] dark:text-white mb-4">
                    Start Your Journey
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
                    Ready to see real changes? Schedule your initial
                    consultation today.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 w-full justify-center py-4 bg-[#4a8c6a] text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#3d7558] transition-all shadow-xl hover:scale-105 active:scale-95"
                  >
                    Book Consultation <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Support Link */}
                <div className="flex items-center justify-center gap-3 text-gray-400 text-xs font-bold uppercase tracking-widest py-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
                  <MessageSquare className="w-4 h-4 text-[#4a8c6a]" /> Have
                  Questions?{" "}
                  <Link
                    to="/contact"
                    className="text-[#e28e45] hover:underline"
                  >
                    Chat with us
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default ServiceDetails;
