"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  FileUp,
  ShieldCheck,
  History,
  Upload,
  Download,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Scatter,
} from "recharts";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useRouter } from "next/navigation";
export default function DashboardPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [recentFiles, setRecentFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState("");
  const [report, setReport] = useState(null);
  const reportRef = useRef();
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login"); // redirect مباشرة
    } else {
      setAuthChecked(true);
    }
  }, [router]);

  // ✅ جلب البيانات (يتنفذ فقط إذا المستخدم مسجل دخول)
  useEffect(() => {
    if (!authChecked) return; // ما يشتغل إلا بعد التأكد من التوكن
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          "https://cyber-vision-backend-production.up.railway.app/api/history",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const data = await res.json();
        setRecentFiles(data);
      } catch (err) {
        console.error("Error fetching history:", err);
      }
    };
    fetchHistory();
  }, [authChecked]);

  if (!authChecked) {
    return null; // ⬅️ ما يرندر شيء لين ما نعرف إذا في توكن
  }

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        "https://cyber-vision-backend-production.up.railway.app/api/history",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (!res.ok) throw new Error("Failed to fetch history");
      const data = await res.json();
      setRecentFiles(data);
    } catch (err) {
      console.error("❌ Error fetching history:", err.message);
    }
  };

  // ✅ اختيار ملف
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // ✅ رفع الملف وتحليل التقرير
  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a .pcap file to upload.");
      return;
    }
    try {
      setLoading(true);
      setUploadMsg("");
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("file", selectedFile);

      const res = await fetch(
        "https://cyber-vision-backend-production.up.railway.app/api/upload",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        },
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Upload failed");
      }

      const data = await res.json();
      setUploadMsg("File uploaded & analyzed successfully!");
      setSelectedFile(null);
      setReport(data.history.report); // ⬅️ حفظ التقرير
      fetchHistory();
    } catch (err) {
      setUploadMsg("Upload failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Download Report as PDF
  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    const canvas = await html2canvas(reportRef.current);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save("analysis-report.pdf");
  };

  // ✅ إحصائيات
  const stats = [
    {
      id: 1,
      title: "Files Uploaded",
      value: recentFiles.length,
      icon: <FileUp className="w-8 h-8 text-blue-500" />,
    },
    {
      id: 2,
      title: "Threats Detected",
      value: recentFiles.reduce((acc, f) => acc + (f.threats || 0), 0),
      icon: <ShieldCheck className="w-8 h-8 text-red-500" />,
    },
    {
      id: 3,
      title: "Reports Generated",
      value: recentFiles.filter((f) => f.status === "Analyzed").length,
      icon: <BarChart3 className="w-8 h-8 text-green-500" />,
    },
    {
      id: 4,
      title: "Analysis History",
      value: "View",
      icon: <History className="w-8 h-8 text-yellow-500" />,
    },
  ];

  const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444"];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6 md:px-12 mt-10">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-10"
      >
        Dashboard
      </motion.h1>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center hover:shadow-xl transition"
          >
            {stat.icon}
            <h3 className="mt-3 font-semibold text-gray-700">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Upload Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white rounded-2xl shadow-md p-8 mb-12 text-center"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Upload className="w-6 h-6 text-blue-500" /> Upload PCAP File
        </h2>
        <div className="flex flex-col items-center gap-4">
          <input
            type="file"
            accept=".pcap"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
          />
          {selectedFile && (
            <p className="text-gray-700">
              Selected File:{" "}
              <span className="font-medium">{selectedFile.name}</span>
            </p>
          )}
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-all"
          >
            {loading ? "Uploading..." : "Upload & Analyze"}
          </button>
          {uploadMsg && (
            <p className="text-sm mt-3 text-gray-700">{uploadMsg}</p>
          )}
        </div>
      </motion.div>

      {/* Full Report Section */}
      {report && (
        <motion.div
          ref={reportRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-2xl shadow-md p-8 mb-12"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Analysis Report
            </h2>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>

          {/* Summary */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="font-semibold text-lg mb-2">Top Sources</h3>
              <ul className="list-disc list-inside text-gray-700">
                {Object.entries(report.top_sources || {}).map(([ip, count]) => (
                  <li key={ip}>
                    {ip} → <span className="font-bold">{count}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Top Destinations</h3>
              <ul className="list-disc list-inside text-gray-700">
                {Object.entries(report.top_destinations || {}).map(
                  ([ip, count]) => (
                    <li key={ip}>
                      {ip} → <span className="font-bold">{count}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Threats */}
          <div className="mb-8">
            <h3 className="font-semibold text-lg mb-2 text-red-600">
              Threats & Suspicious Activities
            </h3>
            {report.anomalies?.length > 0 && (
              <p>🚨 Anomalies: {report.anomalies.join(", ")}</p>
            )}
            {report.port_scanners?.length > 0 && (
              <p>🛑 Port Scanners: {report.port_scanners.join(", ")}</p>
            )}
            {report.brute_force?.length > 0 && (
              <p>⚠️ Brute Force Attempts: {report.brute_force.join(", ")}</p>
            )}
            {!report.anomalies?.length &&
              !report.port_scanners?.length &&
              !report.brute_force?.length && (
                <p className="text-green-600">
                  ✅ No suspicious activities found
                </p>
              )}
          </div>

          {/* Charts */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Protocol Pie Chart */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-center">
                Protocol Distribution
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={Object.entries(
                      report.protocol_distribution || {}
                    ).map(([proto, count]) => ({
                      name: proto,
                      value: count,
                    }))}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                    dataKey="value"
                  >
                    {Object.entries(report.protocol_distribution || {}).map(
                      (_, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index % COLORS.length]}
                        />
                      )
                    )}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Scatter Chart (Anomalies) */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-center">
                Anomaly Detection
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <ScatterChart>
                  <CartesianGrid />
                  <XAxis type="number" dataKey="unique_ports" name="Ports" />
                  <YAxis
                    type="number"
                    dataKey="unique_dsts"
                    name="Destinations"
                  />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter
                    name="Traffic"
                    data={
                      report.anomaly_points || [
                        { unique_ports: 10, unique_dsts: 5 },
                        { unique_ports: 60, unique_dsts: 2 },
                      ]
                    }
                    fill="#3b82f6"
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      )}

      {/* Recent Files */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white rounded-2xl shadow-md p-8"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Recent Uploads
        </h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left bg-gray-100">
              <th className="p-3 text-gray-700 font-semibold">File Name</th>
              <th className="p-3 text-gray-700 font-semibold">Status</th>
              <th className="p-3 text-gray-700 font-semibold">Threats</th>
              <th className="p-3 text-gray-700 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentFiles.length > 0 ? (
              recentFiles.map((file) => (
                <tr key={file.id} className="border-b">
                  <td className="p-3">{file.file_name}</td>
                  <td
                    className={`p-3 font-medium ${
                      file.status === "Analyzed"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {file.status}
                  </td>
                  <td className="p-3">{file.threats}</td>
                  <td className="p-3">
                    {new Date(file.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-3 text-center text-gray-500">
                  No files uploaded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
