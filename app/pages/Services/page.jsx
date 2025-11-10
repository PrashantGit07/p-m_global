"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
    FaMicrochip,
    FaTools,
    FaPlug,
    FaCogs,
    FaBatteryHalf,
    FaLightbulb,
    FaWifi,
    FaCheckCircle,
} from "react-icons/fa";

const Services = () => {
    const router = useRouter();

    const services = [
        {
            icon: <FaMicrochip className="text-5xl" />,
            title: "Semiconductors",
            description:
                "We supply a wide range of high-quality semiconductors for modern electronics and industrial applications.",
            features: ["ICs & Microcontrollers", "Transistors & Diodes", "Voltage Regulators"],
        },
        {
            icon: <FaTools className="text-5xl" />,
            title: "Passive Components",
            description:
                "Reliable and precision-built passive components designed for consistency, durability, and performance.",
            features: ["Resistors & Capacitors", "Inductors", "Crystal Oscillators"],
        },
        {
            icon: <FaPlug className="text-5xl" />,
            title: "Connectors & Cables",
            description:
                "Durable connectors and high-performance cables that ensure stable and secure electronic connections.",
            features: ["PCB Connectors", "Terminal Blocks", "Ribbon & Socket Cables"],
        },
        {
            icon: <FaCogs className="text-5xl" />,
            title: "Electromechanical Components",
            description:
                "Reliable electromechanical components for automation, control systems, and hardware integration.",
            features: ["Relays", "Switches & Buzzers", "Sensors"],
        },
        {
            icon: <FaBatteryHalf className="text-5xl" />,
            title: "Power Solutions",
            description:
                "Comprehensive power components to support your devices and circuits with efficiency and safety.",
            features: ["Adapters & Converters", "Batteries", "Chargers"],
        },
        {
            icon: <FaLightbulb className="text-5xl" />,
            title: "LED & Display Modules",
            description:
                "Innovative display and lighting modules that deliver superior performance and visual clarity.",
            features: ["SMD LEDs", "LCD/OLED Displays", "Touch Panels"],
        },
        {
            icon: <FaWifi className="text-5xl" />,
            title: "Embedded & IoT Modules",
            description:
                "Smart IoT and embedded solutions designed for seamless connectivity and rapid prototyping.",
            features: ["Wi-Fi/Bluetooth Modules", "Sensors", "Boards (Arduino, Raspberry Pi)"],
        },
    ];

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
                        <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Product Range</h1>
                        <div className="flex items-center justify-center gap-2 text-lg">
                            <span className="hover:underline cursor-pointer"
                                onClick={() => router.push('/pages/Home')}
                            >Home</span>
                            <span>→</span>
                            <span>Products</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-xl text-gray-700 leading-relaxed"
                    >
                        <strong>P & M Global</strong> is a trusted importer and supplier of high-quality electronic components, serving industries across India.
                        We specialize in sourcing reliable, cost-effective components from global manufacturers to support innovation in electronics design, R&D, and large-scale production.
                        With a commitment to quality, authenticity, and timely delivery, we bridge the gap between international suppliers and Indian manufacturers — ensuring you get the right parts, at the right time, and at the right price.
                    </motion.p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{
                                    y: -10,
                                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                                }}
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
                            >
                                <div className="p-8">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-emerald-600 mb-6 group-hover:text-teal-600 transition-colors duration-300"
                                    >
                                        {service.icon}
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-2">
                                        {service.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                                <FaCheckCircle className="text-emerald-500 shrink-0" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Our Process
                        </h2>
                        <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
                    </motion.div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Sourcing", desc: "We connect with global manufacturers for genuine components." },
                            { step: "02", title: "Quality Check", desc: "All products are verified for performance and authenticity." },
                            { step: "03", title: "Distribution", desc: "Timely and safe delivery to clients across India." },
                            { step: "04", title: "Support", desc: "Ongoing assistance for your supply and technical requirements." },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="text-center"
                            >
                                <motion.div
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.6 }}
                                    className="text-6xl font-bold text-emerald-600/20 mb-4"
                                >
                                    {item.step}
                                </motion.div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-emerald-600 to-teal-600">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-6"
                    >
                        Looking for Reliable Electronic Components?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-white/90 mb-8"
                    >
                        Contact us today to get the best electronic components sourced globally for your needs.
                    </motion.p>
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => router.push("/pages/Contact")}
                        className="bg-white text-emerald-700 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 cursor-pointer"
                    >
                        Contact Us
                    </motion.button>
                </div>
            </section>
        </div>
    );
};

export default Services;
