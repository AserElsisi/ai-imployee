"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartPie,
  faUsers,
  faFileInvoice,
  faMoneyBillWave,
  faCalendarAlt,
  faTasks,
  faChartBar,
  faClock,
  faCog,
  faRobot,
  faSignOutAlt,
} from "@fortawesome/free-solid-svg-icons";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: faChartPie, path: "/" },
    { id: "crm", label: "CRM", icon: faUsers, path: "/crm" },
    { id: "quotations", label: "Quotations", icon: faFileInvoice, path: "/quotations" },
    { id: "invoices", label: "Invoices", icon: faMoneyBillWave, path: "/invoices" },
    { id: "meetings", label: "Meetings", icon: faCalendarAlt, path: "/meetings" },
    { id: "tasks", label: "Tasks", icon: faTasks, path: "/tasks" },
    { id: "reports", label: "Reports", icon: faChartBar, path: "/reports" },
    { id: "history", label: "History", icon: faClock, path: "/history" },
    { id: "settings", label: "Settings", icon: faCog, path: "/settings" },
  ];

  return (
    <div className="w-72 bg-linear-to-b from-[#0B1A33] to-[#0F2847] text-white h-screen p-5 fixed flex flex-col shadow-2xl">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10 pb-6 border-b border-[#D4A843]/30">
        <div className="w-12 h-12 bg-linear-to-br from-[#D4A843] to-[#B8922E] rounded-xl flex items-center justify-center shadow-lg shadow-[#D4A843]/30">
          <FontAwesomeIcon icon={faRobot} className="text-[#0B1A33] text-2xl" />
        </div>
        <div>
          <h2 className="text-2xl font-bold leading-tight text-white">
            AI <span className="text-[#D4A843]">Employee</span>
          </h2>
          <p className="text-xs text-[#D4A843]/60 font-light">AI Sales Assistant</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-[#D4A843]/20 text-[#D4A843] border-r-4 border-[#D4A843]' 
                  : 'hover:bg-white/10 text-gray-300 hover:text-white'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className={isActive ? 'text-[#D4A843]' : 'text-gray-400'} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-[#D4A843]/20 pt-4 mt-4">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 mb-3">
          <div className="w-10 h-10 bg-linear-to-br from-[#D4A843] to-[#B8922E] rounded-full flex items-center justify-center text-[#0B1A33] font-bold text-sm">
            A
          </div>
          <div>
            <p className="text-sm font-medium text-white">Admin</p>
            <p className="text-xs text-[#D4A843]/60">Administrator</p>
          </div>
        </div>
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-300">
          <FontAwesomeIcon icon={faSignOutAlt} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}