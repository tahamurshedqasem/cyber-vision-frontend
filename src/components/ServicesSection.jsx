"use client";
import { motion } from "framer-motion";
import {
  UploadCloud,
  SearchCheck,
  FileBarChart2,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "PCAP Upload & AI Analysis",
    description:
      "Securely upload your .pcap files and let Cyber Vision AI intelligently analyze network traffic in real-time.",
    icon: <UploadCloud className="w-12 h-12 text-blue-500" />,
  },
  {
    id: 2,
    title: "Advanced Anomaly Detection",
    description:
      "Detect suspicious traffic patterns, brute-force attacks, port scans, and unusual behaviors with high precision.",
    icon: <SearchCheck className="w-12 h-12 text-green-500" />,
  },
  {
    id: 3,
    title: "Comprehensive Visual Reports",
    description:
      "Generate detailed reports with traffic statistics, interactive charts, and actionable cybersecurity insights.",
    icon: <FileBarChart2 className="w-12 h-12 text-purple-500" />,
  },
  {
    id: 4,
    title: "Actionable Security Intelligence",
    description:
      "Empower IT teams and security professionals with data-driven intelligence for smarter decision-making.",
    icon: <ShieldCheck className="w-12 h-12 text-yellow-500" />,
  },
];

export default function ServicesSection() {
  return (
    <section
      className="relative bg-gray-900 text-white py-20 px-6 md:px-12"
      id="services"
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-extrabold mb-6"
        >
          Our <span className="text-blue-400">Services</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12"
        >
          Cyber Vision AI delivers a powerful suite of AI-driven cybersecurity
          tools designed to analyze, detect, and secure your network traffic
          with speed, accuracy, and confidence.
        </motion.p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-700 hover:border-blue-500"
            >
              <div className="flex justify-center mb-6">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
