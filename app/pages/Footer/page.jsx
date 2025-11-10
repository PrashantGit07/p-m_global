"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    FaFacebookF,
    FaTwitter,
    FaLinkedinIn,
    FaInstagram,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaArrowRight,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const router = useRouter();

    // ✅ Removed Blogs and Certifications, and added routes
    const quickLinks = [
        { name: "Home", path: "/pages/Home" },
        { name: "About Us", path: "/pages/AboutUs" },
        { name: "Services", path: "/pages/Services" },
        { name: "Contact Us", path: "/pages/Contact" },
    ];

    const services = [
        "Semiconductors",
        "Passive Components",
        "Connectors & Cables",
        "Electromechanical Components",
        "Power Solutions",
        "Embedded & IoT Modules",
    ];

    const socialLinks = [
        { icon: <FaFacebookF />, color: "hover:bg-blue-600" },
        { icon: <FaTwitter />, color: "hover:bg-sky-500" },
        { icon: <FaLinkedinIn />, color: "hover:bg-blue-700" },
        { icon: <FaInstagram />, color: "hover:bg-pink-600" },
    ];

    return (
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Company Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                            P&M Global
                        </h3>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            A trusted importer and supplier of high-quality electronic
                            components — connecting global manufacturers with industries
                            across India through reliability, authenticity, and timely
                            delivery.
                        </p>

                        <div className="flex gap-3">
                            {socialLinks.map((social, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`bg-gray-700 p-3 rounded-lg transition-all duration-300 ${social.color} cursor-pointer`}
                                >
                                    {social.icon}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h4 className="text-xl font-bold mb-6 relative inline-block">
                            Quick Links
                            <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-emerald-500"></div>
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <motion.li
                                    key={index}
                                    whileHover={{ x: 5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <p
                                        className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 group cursor-pointer"
                                        onClick={() => router.push(link.path)}
                                    >
                                        <FaArrowRight className="text-xs group-hover:text-emerald-400" />
                                        {link.name}
                                    </p>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Services */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h4 className="text-xl font-bold mb-6 relative inline-block">
                            Our Product Range
                            <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-emerald-500"></div>
                        </h4>
                        <ul className="space-y-3">
                            {services.map((service, index) => (
                                <motion.li
                                    key={index}
                                    whileHover={{ x: 5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <p
                                        className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 group cursor-pointer"
                                        onClick={() => router.push("/pages/Services")}
                                    >
                                        <FaArrowRight className="text-xs group-hover:text-emerald-400" />
                                        {service}
                                    </p>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <h4 className="text-xl font-bold mb-6 relative inline-block">
                            Get in Touch
                            <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-emerald-500"></div>
                        </h4>
                        <div className="space-y-4">
                            <motion.div
                                whileHover={{ x: 5 }}
                                className="flex items-start gap-3 text-gray-400"
                            >
                                <FaMapMarkerAlt className="text-emerald-500 mt-1 shrink-0" />
                                <p className="text-sm">
                                    P&M Global Electronics Pvt. Ltd. <br />
                                    Building 10, Tower B, DLF Cyber City <br />
                                    Gurugram, Haryana, India
                                </p>
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 5 }}
                                className="flex items-center gap-3 text-gray-400"
                            >
                                <FaPhone className="text-emerald-500 flex-shrink-0" />
                                <p className="text-sm">+91 98765 43210</p>
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 5 }}
                                className="flex items-center gap-3 text-gray-400"
                            >
                                <FaEnvelope className="text-emerald-500 flex-shrink-0" />
                                <p className="text-sm">info@pnglobal.in</p>
                            </motion.div>
                        </div>

                        {/* Newsletter */}
                        <div className="mt-6">
                            <p className="text-gray-400 text-sm mb-3">
                                Stay updated with our latest product arrivals and industry
                                insights.
                            </p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors duration-300 text-sm"
                                />
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
                                >
                                    <FaArrowRight />
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-gray-400 text-sm text-center md:text-left"
                        >
                            © {currentYear} P&M Global. All rights reserved.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex gap-6 text-sm"
                        >
                            <p className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 cursor-pointer">
                                Privacy Policy
                            </p>
                            <p className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 cursor-pointer">
                                Terms & Conditions
                            </p>
                            <p className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 cursor-pointer">
                                Privacy & Cookies
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
