"use client";

import { useState } from "react";
import { api } from "../../services/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTasks,
  faEnvelope,
  faFileInvoice,
  faRobot,
  faArrowUp,
  faPaperPlane,
  faSpinner,
  faChartLine,
  faUsers,
  faClock,
  faCheckCircle,
  faExclamationTriangle,
  faStar,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";

interface Stats {
  tasks: number;
  emails: number;
  quotations: number;
  requests: number;
}

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
  status?: "pending" | "success" | "error";
}

export default function Sidebar1() {
  const [stats] = useState<Stats>({
    tasks: 47,
    emails: 128,
    quotations: 23,
    requests: 3245,
  });

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content: "👋 Hello! I'm your AI Employee. How can I help you today?",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await api.executeCommand(input);
      
      let aiContent = "";
      if (response.success) {
        aiContent = response.result?.message || `✅ Task completed successfully! (ID: ${response.task_id})`;
      } else {
        aiContent = `❌ Error: ${response.error || "Something went wrong"}`;
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: aiContent,
        timestamp: new Date(),
        status: response.success ? "success" : "error",
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: "❌ Sorry, I couldn't process that. Please check if the backend is running.",
        timestamp: new Date(),
        status: "error",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    { label: "Tasks", value: stats.tasks, change: "+12%", icon: faTasks, color: "from-blue-500 to-blue-600", bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100" },
    { label: "Emails", value: stats.emails, change: "+8%", icon: faEnvelope, color: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100" },
    { label: "Quotations", value: stats.quotations, change: "+5%", icon: faFileInvoice, color: "from-amber-500 to-amber-600", bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100" },
    { label: "AI Requests", value: stats.requests.toLocaleString(), change: "+22%", icon: faRobot, color: "from-purple-500 to-purple-600", bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-100" },
  ];

  return (
    <div className="w-full">
      {/* Header with Gradient */}
      <div className="relative mb-8 p-6 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-lg shadow-blue-500/20 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <FontAwesomeIcon icon={faRobot} className="text-white text-3xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Welcome back! 👋</h1>
              <p className="text-blue-100/80">Here's what's happening with your AI workforce</p>
            </div>
          </div>
          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm">
              <FontAwesomeIcon icon={faStar} className="text-yellow-300 text-xs" />
              <span className="text-white text-sm">Pro Plan</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm">
              <FontAwesomeIcon icon={faClock} className="text-blue-200 text-xs" />
              <span className="text-white text-sm">Last active: 2 min ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100/50 hover:border-blue-200"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-br ${stat.color} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition`} />
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-500">{stat.label}</span>
                <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center shadow-sm group-hover:scale-110 transition`}>
                  <FontAwesomeIcon icon={stat.icon} className={`text-lg ${stat.text}`} />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-green-500 text-xs font-medium">{stat.change}</span>
                <FontAwesomeIcon icon={faArrowUp} className="text-green-500 text-[10px]" />
                <span className="text-xs text-gray-400 ml-1">this week</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chat Interface */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100/50 overflow-hidden">
        <div className="p-5 border-b border-gray-100/50 bg-linear-to-r from-gray-50/50 to-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <FontAwesomeIcon icon={faRobot} className="text-white text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  AI Command Center
                  <span className="text-[8px] bg-green-500/20 text-green-600 px-2 py-0.5 rounded-full">Live</span>
                </h3>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 text-xs font-medium bg-linear-to-r from-blue-50 to-purple-50 text-blue-600 rounded-full border border-blue-100">
                GPT-4
              </span>
              <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
                <FontAwesomeIcon icon={faBolt} />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gray-50/30 p-4 h-72 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`
                  max-w-[75%] px-5 py-3 rounded-2xl shadow-sm
                  ${msg.type === "user"
                    ? "bg-linear-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : msg.status === "error"
                    ? "bg-red-50 text-red-800 border border-red-200"
                    : "bg-white text-gray-900 border border-gray-100 shadow-sm"
                  }
                `}
              >
                <div className="text-sm leading-relaxed">{msg.content}</div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[10px] opacity-60">
                    {msg.timestamp.toLocaleTimeString()}
                  </span>
                  {msg.type === "ai" && msg.status === "success" && (
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 text-[10px]" />
                  )}
                  {msg.type === "ai" && msg.status === "error" && (
                    <FontAwesomeIcon icon={faExclamationTriangle} className="text-red-500 text-[10px]" />
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-100 px-5 py-3 rounded-2xl shadow-sm flex items-center gap-2">
                <FontAwesomeIcon icon={faSpinner} className="text-blue-500 text-sm animate-spin" />
                <span className="text-sm text-gray-500">Thinking...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100/50 bg-white">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a command... (e.g., Send email to John)"
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-sm"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="px-6 py-3 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm whitespace-nowrap"
            >
              <span>Send</span>
              <FontAwesomeIcon icon={faPaperPlane} className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}