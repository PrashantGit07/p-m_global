"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

const ContactUs = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        if (!formData.name || !formData.email || !formData.message) {
            alert('Please fill all required fields.');
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('/api/sendEmail', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                alert('✅ Thank you for contacting us! Your enquiry has been sent successfully.');
                setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            } else {
                alert(`❌ Failed to send message: ${data.error || 'Unknown error'}`);
            }
        } catch (err) {
            console.error(err);
            alert('❌ Something went wrong while sending the message.');
        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        {
            icon: <FaPhone className="text-3xl" />,
            title: "Phone",
            details: ["+91 9026747270", "+91 8299026747"],
            color: "from-blue-500 to-blue-600"
        },
        {
            icon: <FaEnvelope className="text-3xl" />,
            title: "Email",
            details: ["info@pnnglobal.com", "support@pnnglobal.com"],
            color: "from-emerald-500 to-emerald-600"
        },
        {
            icon: <FaMapMarkerAlt className="text-3xl" />,
            title: "Head Office",
            details: ["123 Business Avenue", "New Delhi, DL 7777, India"],
            color: "from-purple-500 to-purple-600"
        },
        {
            icon: <FaClock className="text-3xl" />,
            title: "Business Hours",
            details: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sunday: Closed"],
            color: "from-orange-500 to-orange-600"
        }
    ];

    const offices = [
        {
            title: "New Delhi Head Office",
            address: "Building 10, Tower B, DLF Cyber City",
            city: "Gurugram, Haryana 122002",
            country: "India"
        },
        {
            title: "Lucknow Regional Office",
            address: "B-112, Indira Nagar, Near Munshi Pulia Metro Station",
            city: "Lucknow, Uttar Pradesh 226016",
            country: "India"
        }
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
                        <h1 className="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
                        <div className="flex items-center justify-center gap-2 text-lg">
                            <span className="hover:underline cursor-pointer" onClick={() => router.push('/pages/Home')}>Home</span>
                            <span>→</span>
                            <span>Contact Us</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{
                                    y: -10,
                                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                                }}
                                className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
                            >
                                <div className={`bg-gradient-to-r ${info.color} p-6 text-white text-center`}>
                                    <motion.div
                                        whileHover={{ scale: 1.2, rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                        className="inline-block"
                                    >
                                        {info.icon}
                                    </motion.div>
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-bold text-gray-800 mb-3">{info.title}</h3>
                                    {info.details.map((detail, idx) => (
                                        <p key={idx} className="text-gray-600 text-sm mb-1">
                                            {detail}
                                        </p>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form and Map */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                                    Enquiry Form
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    Fill out the form below and we'll get back to you within 24 hours
                                </p>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Your Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors duration-300"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                Your Email *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors duration-300"
                                                placeholder="john@example.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                Phone Number *
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors duration-300"
                                                placeholder="+91 9876543210"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors duration-300"
                                            placeholder="How can we help you?"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Your Message *
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="5"
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors duration-300 resize-none"
                                            placeholder="Tell us more about your requirements..."
                                        ></textarea>
                                    </div>

                                    <motion.button
                                        onClick={handleSubmit}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        disabled={loading}
                                        className={`w-full text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${loading
                                            ? "bg-gray-400"
                                            : "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                                            }`}
                                    >
                                        {loading ? "Sending..." : "Send Message"}
                                        <FaPaperPlane />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>

                        {/* Map and Offices (unchanged) */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="space-y-6"
                        >
                            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden h-80">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.345061276087!2d77.08991147518963!3d28.496611475740527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1938a0db7a87%3A0x7f42c3f34baf429d!2sDLF%20Cyber%20City!5e0!3m2!1sen!2sin!4v1731185631984!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Office Location - DLF Cyber City, Gurugram"
                                />

                            </div>

                            <div className="space-y-4">
                                {offices.map((office, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        whileHover={{ x: 5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                                        className="bg-white rounded-xl shadow-lg p-6"
                                    >
                                        <h3 className="text-xl font-bold text-emerald-600 mb-2">
                                            {office.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm">{office.address}</p>
                                        <p className="text-gray-600 text-sm">{office.city}</p>
                                        <p className="text-gray-600 text-sm font-semibold">{office.country}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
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
                        Let's Start a Conversation
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-white/90"
                    >
                        We're here to answer any questions and help you get started with your project
                    </motion.p>
                </div>
            </section>
        </div>
    );
};

export default ContactUs;
