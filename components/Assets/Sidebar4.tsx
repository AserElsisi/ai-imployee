"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faEye,
  faEdit,
  faEllipsisV,
  faMoneyBillWave,
  faFileInvoice,
  faCheckCircle,
  faClock,
  faExclamationTriangle,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";

interface Invoice {
  id: number;
  customer: string;
  amount: number;
  date: string;
  status: "Paid" | "Unpaid" | "Overdue";
}

export default function Sidebar4() {
  const [invoices] = useState<Invoice[]>([
    {
      id: 1,
      customer: "Tech Solutions",
      amount: 25000,
      date: "2026-08-01",
      status: "Paid",
    },
    {
      id: 2,
      customer: "Design Studio",
      amount: 15000,
      date: "2026-08-05",
      status: "Unpaid",
    },
    {
      id: 3,
      customer: "Build Corp",
      amount: 42000,
      date: "2026-07-28",
      status: "Overdue",
    },
  ]);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "Paid":
        return { 
          color: "bg-green-100 text-green-700 border-green-200", 
          icon: faCheckCircle,
          label: "Paid ✓"
        };
      case "Unpaid":
        return { 
          color: "bg-yellow-100 text-yellow-700 border-yellow-200", 
          icon: faClock,
          label: "Unpaid ⏳"
        };
      case "Overdue":
        return { 
          color: "bg-red-100 text-red-700 border-red-200", 
          icon: faExclamationTriangle,
          label: "Overdue ⚠️"
        };
      default:
        return { 
          color: "bg-gray-100 text-gray-700 border-gray-200", 
          icon: faClock,
          label: "Unknown"
        };
    }
  };

  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const paidCount = invoices.filter(inv => inv.status === "Paid").length;
  const overdueCount = invoices.filter(inv => inv.status === "Overdue").length;

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent truncate">
            💰 Invoices
          </h1>
          <p className="text-sm text-gray-500 flex items-center gap-2 flex-wrap">
            Manage your invoices and track payments
            <span className="w-1 h-1 bg-gray-300 rounded-full hidden sm:inline"></span>
            <span className="text-xs text-rose-500 font-medium">3 total</span>
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button className="px-3 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300 flex items-center gap-2 text-sm whitespace-nowrap">
            <FontAwesomeIcon icon={faDownload} className="text-gray-400 text-xs" />
            Export
          </button>
          <button className="px-3 py-2 bg-linear-to-r from-rose-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-rose-500/30 transition-all duration-300 flex items-center gap-2 text-sm whitespace-nowrap">
            <FontAwesomeIcon icon={faPlus} className="text-xs" />
            <span>New</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100/50 hover:border-blue-200 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Total</p>
              <p className="text-lg font-bold text-gray-900 mt-1">{invoices.length}</p>
            </div>
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faFileInvoice} className="text-blue-500 text-sm" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100/50 hover:border-emerald-200 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Amount</p>
              <p className="text-lg font-bold text-gray-900 mt-1">${(totalAmount/1000).toFixed(1)}K</p>
            </div>
            <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faMoneyBillWave} className="text-emerald-500 text-sm" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100/50 hover:border-green-200 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Paid</p>
              <p className="text-lg font-bold text-green-600 mt-1">{paidCount}</p>
            </div>
            <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 text-sm" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100/50 hover:border-red-200 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Overdue</p>
              <p className="text-lg font-bold text-red-600 mt-1">{overdueCount}</p>
            </div>
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faExclamationTriangle} className="text-red-500 text-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="bg-linear-to-r from-gray-50 to-gray-100/50">
                <th className="px-3 py-2.5 text-left text-[10px] font-medium text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {invoices.map((inv) => {
                const statusConfig = getStatusConfig(inv.status);
                return (
                  <tr key={inv.id} className="hover:bg-gray-50/50 transition group">
                    <td className="px-3 py-3 whitespace-nowrap text-sm font-medium text-gray-500">
                      #{inv.id.toString().padStart(3, '0')}
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-linear-to-br from-rose-100 to-pink-100 rounded-lg flex items-center justify-center text-rose-600 font-semibold text-xs shrink-0">
                          {inv.customer.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-900 text-sm truncate max-w-[100px]">{inv.customer}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className="font-bold text-gray-900 text-sm">
                        ${inv.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-500">
                      {inv.date}
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusConfig.color}`}>
                        <FontAwesomeIcon icon={statusConfig.icon} className="text-[8px]" />
                        {statusConfig.label}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition text-xs">
                          <FontAwesomeIcon icon={faEye} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition text-xs">
                          <FontAwesomeIcon icon={faEdit} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition text-xs">
                          <FontAwesomeIcon icon={faEllipsisV} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}