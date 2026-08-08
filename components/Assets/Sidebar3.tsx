"use client";

import { useState } from "react";

interface Quotation {
  id: number;
  customer: string;
  amount: number;
  date: string;
  status: "Draft" | "Sent" | "Approved" | "Rejected";
}

export default function Sidebar3() {
  const [quotations] = useState<Quotation[]>([
    {
      id: 1,
      customer: "Tech Solutions",
      amount: 25000,
      date: "2026-08-07",
      status: "Sent",
    },
    {
      id: 2,
      customer: "Design Studio",
      amount: 15000,
      date: "2026-08-06",
      status: "Approved",
    },
    {
      id: 3,
      customer: "Build Corp",
      amount: 42000,
      date: "2026-08-05",
      status: "Draft",
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Sent":
        return "bg-blue-100 text-blue-800";
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">📄 Quotations</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          + New Quotation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-600 text-sm">Total Quotations</p>
          <p className="text-2xl font-bold">3</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-600 text-sm">Total Amount</p>
          <p className="text-2xl font-bold">$82,000</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-600 text-sm">Approved</p>
          <p className="text-2xl font-bold text-green-600">1</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                #
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {quotations.map((q) => (
              <tr key={q.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                  #{q.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                  {q.customer}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">
                  ${q.amount.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                  {q.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      q.status
                    )}`}
                  >
                    {q.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}