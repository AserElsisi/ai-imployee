"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faFileInvoice,
  faMoneyBillWave,
  faCalendarAlt,
  faTasks,
  faChartBar,
  faRobot,
  faArrowUp,
  faArrowDown,
} from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  const stats = [
    { id: 1, label: "Total Customers", value: "1,284", change: "+12.5%", icon: faUsers, color: "blue" },
    { id: 2, label: "Quotations", value: "347", change: "+8.2%", icon: faFileInvoice, color: "gold" },
    { id: 3, label: "Invoices", value: "892", change: "+15.3%", icon: faMoneyBillWave, color: "green" },
    { id: 4, label: "Meetings", value: "156", change: "-3.1%", icon: faCalendarAlt, color: "purple" },
    { id: 5, label: "Tasks", value: "423", change: "+22.7%", icon: faTasks, color: "orange" },
    { id: 6, label: "Revenue", value: "$45.2K", change: "+18.6%", icon: faChartBar, color: "red" },
  ];

  const activities = [
    { user: "Ahmed Ali", action: "created a new quotation", time: "2 min ago", icon: faFileInvoice },
    { user: "Sara Mohammed", action: "generated invoice #INV-2024-089", time: "15 min ago", icon: faMoneyBillWave },
    { user: "Khaled Hassan", action: "scheduled meeting with client", time: "1 hour ago", icon: faCalendarAlt },
    { user: "Nora Ahmed", action: 'completed task: "Review Q4 Report"', time: "3 hours ago", icon: faTasks },
  ];

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#0B1A33] flex items-center gap-3">
              Welcome back, Admin
              <span className="text-sm bg-[#D4A843]/20 text-[#D4A843] px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                <FontAwesomeIcon icon={faRobot} className="text-xs" />
                AI Powered
              </span>
            </h1>
            <p className="text-gray-600 mt-1 text-lg">
              Here's what's happening with your business today
            </p>
          </div>
          <button className="px-5 py-2.5 bg-[#D4A843] hover:bg-[#B8922E] text-[#0B1A33] font-semibold rounded-xl transition shadow-lg shadow-[#D4A843]/30 flex items-center gap-2">
            <FontAwesomeIcon icon={faRobot} />
            AI Assistant
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all hover:border-[#D4A843]/30 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                ${stat.color === 'blue' && 'bg-blue-100 text-blue-600'}
                ${stat.color === 'gold' && 'bg-[#D4A843]/20 text-[#D4A843]'}
                ${stat.color === 'green' && 'bg-green-100 text-green-600'}
                ${stat.color === 'purple' && 'bg-purple-100 text-purple-600'}
                ${stat.color === 'orange' && 'bg-orange-100 text-orange-600'}
                ${stat.color === 'red' && 'bg-red-100 text-red-600'}
                group-hover:scale-110 transition-transform
              `}>
                <FontAwesomeIcon icon={stat.icon} className="text-xl" />
              </div>
              <span className={`
                text-xs font-semibold px-2 py-1 rounded-full
                ${stat.change.startsWith('+') ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'}
              `}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-[#0B1A33]">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-[#0B1A33] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#D4A843] rounded-full"></span>
            Quick Actions
          </h3>
          <div className="space-y-3">
            {['Create Quotation', 'Generate Invoice', 'Schedule Meeting', 'Add Task', 'View Reports'].map((action) => (
              <button
                key={action}
                className="w-full text-left px-4 py-3 bg-[#F8FAFC] hover:bg-[#D4A843]/10 rounded-xl transition text-[#0B1A33] font-medium hover:text-[#D4A843] border border-transparent hover:border-[#D4A843]/30"
              >
                {action}
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-[#0B1A33] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#D4A843] rounded-full"></span>
            Recent Activity
          </h3>
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-3 hover:bg-[#F8FAFC] rounded-xl transition">
                <div className="w-10 h-10 bg-[#D4A843]/10 rounded-xl flex items-center justify-center text-[#D4A843]">
                  <FontAwesomeIcon icon={activity.icon} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#0B1A33]">
                    <span className="font-semibold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
                <span className="w-1.5 h-1.5 bg-[#D4A843] rounded-full"></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}