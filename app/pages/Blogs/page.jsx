"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    FaCalendar,
    FaUser,
    FaArrowRight,
    FaSearch,
    FaTags,
} from "react-icons/fa";

const Blogs = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = [
        "All",
        "Components",
        "Supply Chain",
        "Innovation",
        "Industry Insights",
    ];

    const blogs = [
        {
            id: 1,
            title: "The Role of Authentic Components in Electronics Manufacturing",
            excerpt:
                "Discover why sourcing original electronic components is critical for quality, performance, and long-term reliability in modern devices.",
            category: "Components",
            date: "Nov 5, 2025",
            author: "P&M Global Team",
            image:
                "https://images.unsplash.com/photo-1551192335-592eaff28647?auto=format&fit=crop&w=800&q=80",
            readTime: "5 min read",
        },
        {
            id: 2,
            title: "Building a Reliable Supply Chain for Electronic Components",
            excerpt:
                "Learn how P&M Global connects manufacturers with trusted global suppliers to ensure timely deliveries and consistent product quality.",
            category: "Supply Chain",
            date: "Oct 30, 2025",
            author: "P&M Global Team",
            image:
                "https://plus.unsplash.com/premium_photo-1681487963628-1a9298789518?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3VwcGx5JTIwY2hhaW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
            readTime: "6 min read",
        },
        {
            id: 3,
            title: "How IoT is Driving Demand for Advanced Components",
            excerpt:
                "From sensors to wireless modules, explore how IoT innovation is transforming the electronic components market in India and globally.",
            category: "Innovation",
            date: "Oct 22, 2025",
            author: "Tech Insights",
            image:
                "https://media.istockphoto.com/id/1277730699/photo/industrial-technology-concept-communication-network-industry-4-0-factory-automation.webp?a=1&b=1&s=612x612&w=0&k=20&c=aHPM51KjERtfH2GRBMeyMuj4mutrKOp7pZ207hb1rCo=",
            readTime: "6 min read",
        },
        {
            id: 4,
            title: "Understanding Passive Components: The Backbone of Every Circuit",
            excerpt:
                "A closer look at resistors, capacitors, and inductors—key components that form the foundation of every electronic device.",
            category: "Components",
            date: "Oct 15, 2025",
            author: "P&M Global Engineers",
            image:
                "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
            readTime: "7 min read",
        },
        {
            id: 5,
            title: "Sustainability in Electronics: Green Sourcing and E-Waste Reduction",
            excerpt:
                "How responsible sourcing and recycling initiatives are shaping a more sustainable electronics industry.",
            category: "Industry Insights",
            date: "Oct 10, 2025",
            author: "Sustainability Desk",
            image:
                "https://plus.unsplash.com/premium_photo-1679607691186-4550451e13b7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c3VzdGFpbmFiaWxpdHl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
            readTime: "5 min read",
        },
        {
            id: 6,
            title: "Why Component Authenticity Matters for OEMs and Startups",
            excerpt:
                "Counterfeit parts can harm production reliability—here’s how partnering with trusted importers ensures your designs stay dependable.",
            category: "Supply Chain",
            date: "Oct 1, 2025",
            author: "P&M Global Experts",
            image:
                "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=800&q=80",
            readTime: "6 min read",
        },
    ];

    const filteredBlogs =
        selectedCategory === "All"
            ? blogs
            : blogs.filter((blog) => blog.category === selectedCategory);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header Section */}
            <section className="relative py-24 bg-gradient-to-r from-emerald-700 to-teal-600 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-4">Blogs</h1>
                        <div className="flex items-center justify-center gap-2 text-lg">
                            <span className="hover:underline cursor-pointer">Home</span>
                            <span>→</span>
                            <span>Blogs</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Search and Filter Section */}
            <section className="py-12 px-4 bg-white shadow-sm">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                        {/* Search Bar */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative w-full md:w-96"
                        >
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search articles..."
                                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors duration-300"
                            />
                        </motion.div>

                        {/* Category Filter */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-2 flex-wrap"
                        >
                            <FaTags className="text-emerald-600" />
                            {categories.map((category) => (
                                <motion.button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${selectedCategory === category
                                        ? "bg-emerald-600 text-white shadow-lg"
                                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                        }`}
                                >
                                    {category}
                                </motion.button>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ y: -5 }}
                        className="relative bg-white rounded-2xl shadow-2xl overflow-hidden cursor-pointer group"
                    >
                        <div className="grid md:grid-cols-2 gap-0">
                            <div className="relative h-64 md:h-auto overflow-hidden">
                                <img
                                    src={blogs[0].image}
                                    alt={blogs[0].title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                    Featured
                                </div>
                            </div>
                            <div className="p-8 md:p-12 flex flex-col justify-center">
                                <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold mb-4 w-fit">
                                    {blogs[0].category}
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                                    {blogs[0].title}
                                </h2>
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    {blogs[0].excerpt}
                                </p>
                                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                                    <span className="flex items-center gap-2">
                                        <FaUser /> {blogs[0].author}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <FaCalendar /> {blogs[0].date}
                                    </span>
                                    <span>{blogs[0].readTime}</span>
                                </div>
                                <motion.button
                                    whileHover={{ x: 5 }}
                                    className="text-emerald-600 font-semibold flex items-center gap-2 group/btn"
                                >
                                    Read More
                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-12 px-4 pb-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredBlogs.slice(1).map((blog, index) => (
                            <motion.article
                                key={blog.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{
                                    y: -10,
                                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                                }}
                                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                                        {blog.readTime}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                                        {blog.category}
                                    </span>
                                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-emerald-600 transition-colors duration-300 line-clamp-2">
                                        {blog.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                        {blog.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                                        <span className="flex items-center gap-1">
                                            <FaUser /> {blog.author}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FaCalendar /> {blog.date}
                                        </span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blogs;
