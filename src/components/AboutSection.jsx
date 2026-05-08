"use client";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-gray-50 text-gray-900 py-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            About <span className="text-blue-600">Cyber Vision AI</span>
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Cyber Vision AI is an advanced AI-powered platform designed to
            analyze network traffic data stored in <code>.pcap</code> files.
            Using intelligent machine learning algorithms, it identifies
            communication patterns, detects suspicious activities, and generates
            detailed reports with powerful visual insights.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Whether you're a cybersecurity professional, a student, or an IT
            administrator, Cyber Vision AI provides the tools you need to
            monitor, analyze, and secure your network infrastructure with
            confidence.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition">
              <h3 className="text-3xl font-bold text-blue-600">95%</h3>
              <p className="text-sm text-gray-600">Detection Accuracy</p>
            </div>
            <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition">
              <h3 className="text-3xl font-bold text-green-600">+1,200</h3>
              <p className="text-sm text-gray-600">Analyzed Files</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80"
            alt="About Cyber Vision AI"
            className="rounded-2xl shadow-lg border border-gray-200"
          />
        </motion.div>
      </div>
    </section>
  );
}
