"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faBell,
  faCog,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

export default function Header() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search?q=${searchTerm}`);
    }
  };

  return (
    <header className="bg-linear-to-r from-[#0B1A33] to-[#0F2847] shadow-lg p-4 flex justify-between items-center border-b border-[#D4A843]/20">
      {/* Search */}
      <form onSubmit={handleSearch} className="flex-1 max-w-xl">
        <div className="relative">
          <FontAwesomeIcon
            icon={faSearch}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#D4A843]/60"
            size="sm"
          />
          <input
            type="text"
            placeholder="Search products, orders, customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-[#D4A843]/20 rounded-xl focus:outline-none focus:border-[#D4A843] focus:ring-2 focus:ring-[#D4A843]/20 text-white placeholder:text-gray-400 transition-all"
          />
        </div>
      </form>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button className="relative p-2 hover:bg-white/5 rounded-xl transition-all">
          <FontAwesomeIcon icon={faBell} className="text-gray-300 hover:text-[#D4A843] text-xl" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse border-2 border-[#0B1A33]">
            3
          </span>
        </button>

        {/* Settings */}
        <button className="p-2 hover:bg-white/5 rounded-xl transition-all">
          <FontAwesomeIcon icon={faCog} className="text-gray-300 hover:text-[#D4A843] text-xl" />
        </button>

        <div className="w-px h-8 bg-[#D4A843]/20"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 px-2 py-1 rounded-xl hover:bg-white/5 transition-all cursor-pointer">
          <div className="w-9 h-9 bg-linear-to-br from-[#D4A843] to-[#B8922E] rounded-full flex items-center justify-center text-[#0B1A33] font-bold text-sm">
            A
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-white">Admin</p>
            <p className="text-xs text-[#D4A843]/60">Administrator</p>
          </div>
          <FontAwesomeIcon icon={faChevronDown} className="text-gray-400 text-xs" />
        </div>
      </div>
    </header>
  );
}