"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    FaEye,
    FaBullseye,
    FaHandshake,
    FaAward,
    FaGlobeAmericas,
    FaMicrochip,
    FaLightbulb,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

const AboutUs = () => {

    const router = useRouter();

    const values = [
        {
            icon: <FaAward className="text-4xl" />,
            title: "Excellence",
            description:
                "Ensuring the highest standards of product authenticity, quality, and service in every shipment.",
        },
        {
            icon: <FaHandshake className="text-4xl" />,
            title: "Collaboration",
            description:
                "Working closely with clients and suppliers to build long-term relationships and tailored sourcing solutions.",
        },
        {
            icon: <FaGlobeAmericas className="text-4xl" />,
            title: "Global Reach",
            description:
                "Sourcing from trusted international manufacturers and delivering across India with speed and reliability.",
        },
        {
            icon: <FaLightbulb className="text-4xl" />,
            title: "Innovation",
            description:
                "Continuously exploring new components, technologies, and supply chain efficiencies to keep our clients ahead.",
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
                        <h1 className="text-5xl md:text-6xl font-bold mb-4">About Us</h1>
                        <div className="flex items-center justify-center gap-2 text-lg">
                            <span className="hover:underline cursor-pointer"
                                onClick={() => router.push('/pages/Home')}>Home</span>
                            <span>→</span>
                            <span>About Us</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Company Overview */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
                                About P&M Global
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 my-4">
                                Trusted Importer & Supplier of Electronic Components
                            </h2>
                            <p className="text-gray-600 text-xl leading-relaxed mb-6">
                                With over a decade of proven experience in the electronics
                                components industry, P&M Global is a trusted importer and
                                supplier serving industries across India. We source and deliver
                                a comprehensive range of high-quality components—from
                                semiconductors and passive elements to embedded modules and
                                power solutions.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Partnering with globally recognized manufacturers, we ensure
                                every product meets stringent quality standards. Our efficient
                                logistics network guarantees timely delivery, helping clients
                                streamline production and accelerate innovation.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Whether you’re an R&D engineer, OEM, or large-scale
                                manufacturer, we provide reliable, cost-effective sourcing
                                solutions tailored to your needs—ensuring you get the right
                                parts, at the right time, and at the right price.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                <img
                                    src="https://images.unsplash.com/photo-1551192335-592eaff28647?auto=format&fit=crop&w=800&q=80"
                                    alt="Electronic Components"
                                    className="rounded-lg shadow-lg w-full h-64 object-cover"
                                />
                                <img
                                    src="https://images.unsplash.com/photo-1592659762303-90081d34b277?auto=format&fit=crop&w=800&q=80"
                                    alt="PCB Manufacturing"
                                    className="rounded-lg shadow-lg w-full h-64 object-cover mt-8"
                                />
                                <img
                                    src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80"
                                    alt="Warehouse Storage"
                                    className="rounded-lg shadow-lg w-full h-64 object-cover -mt-8"
                                />
                                <img
                                    src="https://plus.unsplash.com/premium_vector-1682310690550-2a15d23bc36c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGVhbSUyMHdvcmt8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900"
                                    alt="Team Collaboration"
                                    className="rounded-lg shadow-lg w-full h-64 object-cover"
                                />
                            </div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="absolute -bottom-8 -left-8 bg-emerald-600 text-white p-6 rounded-lg shadow-2xl"
                            >
                                <FaMicrochip className="text-4xl mb-2" />
                                <p className="text-4xl font-bold">4+</p>
                                <p className="text-sm">Years of Industry Experience</p>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            whileHover={{
                                y: -5,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                            }}
                            className="bg-gradient-to-br from-emerald-50 to-teal-50 p-10 rounded-2xl shadow-lg"
                        >
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                                className="text-emerald-600 mb-6"
                            >
                                <FaGlobeAmericas className="text-6xl" />
                            </motion.div>
                            <h3 className="text-3xl font-bold text-gray-800 mb-4">
                                Our Vision
                            </h3>
                            <p className="text-gray-600 text-xl leading-relaxed">
                                To become India’s most trusted partner for importing and
                                supplying electronic components—empowering manufacturers,
                                innovators, and industries with reliable, globally sourced parts
                                that drive progress and innovation.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            whileHover={{
                                y: -5,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                            }}
                            className="bg-gradient-to-br from-teal-50 to-emerald-50 p-10 rounded-2xl shadow-lg"
                        >
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                                className="text-teal-600 mb-6"
                            >
                                <FaBullseye className="text-6xl" />
                            </motion.div>
                            <h3 className="text-3xl font-bold text-gray-800 mb-4">
                                Our Mission
                            </h3>
                            <p className="text-gray-600 text-xl leading-relaxed">
                                To deliver exceptional value by providing an extensive range of
                                authentic components, backed by dedicated service, efficient
                                logistics, and an unwavering focus on quality and client
                                satisfaction.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Our Core Values
                        </h2>
                        <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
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
                                className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all duration-300"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.2, rotate: 10 }}
                                    transition={{ duration: 0.3 }}
                                    className="text-emerald-600 mb-4 inline-block"
                                >
                                    {value.icon}
                                </motion.div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
