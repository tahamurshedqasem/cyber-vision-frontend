"use client";
import { motion } from "framer-motion";
import { Shield, Activity, BarChart3 } from "lucide-react";

const features = [
  {
    id: 1,
    title: "AI-Powered Analysis",
    description:
      "Upload your .pcap files and let Cyber Vision AI intelligently analyze network traffic in seconds.",
    icon: <Activity className="w-10 h-10 text-blue-500" />,
  },
  {
    id: 2,
    title: "Advanced Threat Detection",
    description:
      "Identify anomalies such as port scanning, brute-force attacks, and suspicious behaviors with high accuracy.",
    icon: <Shield className="w-10 h-10 text-green-500" />,
  },
  {
    id: 3,
    title: "Interactive Visual Reports",
    description:
      "Generate detailed reports with charts, graphs, and statistics to clearly understand your network activity.",
    icon: <BarChart3 className="w-10 h-10 text-purple-500" />,
  },
];

export default function OverviewSection() {
  return (
    <section
      className="relative bg-gray-900 text-white py-20 px-6 md:px-12"
      id="overview"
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
          Why Choose <span className="text-blue-400">Cyber Vision AI</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12"
        >
          Cyber Vision AI simplifies network traffic analysis by combining
          artificial intelligence, real-time anomaly detection, and powerful
          visual reports — enabling faster, smarter, and more secure decisions.
        </motion.p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-700 hover:border-blue-500"
            >
              <div className="flex justify-center mb-6">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
