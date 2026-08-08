"use client";

import { useState } from "react";

interface Report {
  id: number;
  title: string;
  value: string;
  change: string;
  icon: string;
  color: string;
}

export default function Sidebar7() {
  const [reports] = useState<Report[]>([
    {
      id: 1,
      title: "Revenue Report",
      value: "$82,000",
      change: "↑ 15% from last month",
      icon: "📊",
      color: "text-blue-600",
    },
    {
      id: 2,
      title: "AI Usage",
      value: "3,245",
      change: "↑ 22% from last week",
      icon: "🤖",
      color: "text-purple-600",
    },
    {
      id: 3,
      title: "Customer Growth",
      value: "47",
      change: "↑ 12% this month",
      icon: "👥",
      color: "text-green-600",
    },
    {
      id: 4,
      title: "Productivity",
      value: "89%",
      change: "↑ 5% from last week",
      icon: "📈",
      color: "text-orange-600",
    },
    {
      id: 5,
      title: "Tasks Completed",
      value: "156",
      change: "↑ 18% this month",
      icon: "✅",
      color: "text-emerald-600",
    },
    {
      id: 6,
      title: "Quotations Sent",
      value: "23",
      change: "↑ 8% this week",
      icon: "📄",
      color: "text-indigo-600",
    },
  ]);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">📈 Reports</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Export All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{report.title}</h3>
              <span className="text-2xl">{report.icon}</span>
            </div>
            <p className={`text-3xl font-bold ${report.color} mt-2`}>
              {report.value}
            </p>
            <p className="text-sm text-green-600 mt-1">{report.change}</p>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="mt-6 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">Monthly Performance</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <p className="text-gray-400">📊 Chart will be displayed here</p>
        </div>
      </div>
    </div>
  );
}