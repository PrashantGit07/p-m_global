"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { FaChartLine, FaHandshake, FaLightbulb, FaArrowRight, FaMicrochip, FaWarehouse } from 'react-icons/fa';
import Navbar from "@/app/pages/navbar/page";
import Footer from "@/app/pages/footer/page";
import { useRouter } from 'next/navigation';

const HomePage = () => {

    const router = useRouter()

    const services = [
        {
            icon: <FaMicrochip className="text-5xl text-emerald-600" />,
            title: "Global Component Sourcing",
            description:
                "We import a wide range of authentic electronic components from trusted global manufacturers, ensuring quality and timely availability for your production needs."
        },
        {
            icon: <FaWarehouse className="text-5xl text-emerald-600" />,
            title: "Reliable Supply & Distribution",
            description:
                "Our efficient supply chain and inventory management ensure that you receive the right components at the right time — every time."
        },
        {
            icon: <FaHandshake className="text-5xl text-emerald-600" />,
            title: "Industry Partnerships & Support",
            description:
                "We build strong relationships with clients and suppliers, offering technical support and sourcing expertise to help your projects succeed."
        }
    ];


    const stats = [
        { number: "50+", label: "Clients Worldwide" },
        { number: "5+", label: "Years Experience" },
        { number: "98%", label: "Success Rate" },
        { number: "24/7", label: "Support Available" }
    ];

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
                {/* Hero Section */}
                <section className="relative h-screen flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
                            alt="Business Background"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-emerald-900/90 to-teal-800/80"></div>
                    </div>

                    <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
                        <motion.h1
                            initial={{ opacity: 0, y: -30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
                        >
                            Trusted Importer & Supplier of High-Quality Electronic Components
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-xl md:text-2xl mb-8 text-gray-200"
                        >
                            Delivering reliable and cost-effective components across GLOBE
                        </motion.p>
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-emerald-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer"
                            onClick={() => router.push("/pages/Services")}
                        >
                            Learn More
                            <FaArrowRight className="text-sm" />
                        </motion.button>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="text-center"
                                >
                                    <h3 className="text-4xl md:text-5xl font-bold text-emerald-600 mb-2">{stat.number}</h3>
                                    <p className="text-gray-600 text-sm md:text-base">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services Section */}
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
                                What We Do
                            </h2>
                            <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {services.map((service, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    whileHover={{
                                        y: -10,
                                        boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                                    }}
                                    className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        transition={{ duration: 0.3 }}
                                        className="mb-6"
                                    >
                                        {service.icon}
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                                    <p className="text-gray-600 text-xl leading-relaxed">{service.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-linear-to-r from-emerald-600 to-teal-600">
                    <div className="max-w-4xl mx-auto text-center px-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-5xl font-bold text-white mb-6"
                        >
                            "Looking for Reliable Electronic Components?"

                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl text-white/90 mb-8"
                        >
                            "Partner with P&M Global to source high-quality, cost-effective electronic components — delivered on time, every time."

                        </motion.p>
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-emerald-700 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 cursor-pointer"
                            onClick={() => router.push("/pages/Contact")}
                        >
                            Contact Us Today
                        </motion.button>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    );
};

export default HomePage;