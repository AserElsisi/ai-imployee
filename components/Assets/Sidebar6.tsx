"use client";

import { useState } from "react";

interface Task {
  id: number;
  title: string;
  priority: "High" | "Medium" | "Low";
  status: "Todo" | "In Progress" | "Done";
  assignee: string;
  dueDate: string;
}

export default function Sidebar6() {
  const [tasks] = useState<Task[]>([
    {
      id: 1,
      title: "Send quotation to Tech Solutions",
      priority: "High",
      status: "In Progress",
      assignee: "AI Sales",
      dueDate: "2026-08-08",
    },
    {
      id: 2,
      title: "Follow up with Design Studio",
      priority: "Medium",
      status: "Todo",
      assignee: "AI Assistant",
      dueDate: "2026-08-09",
    },
    {
      id: 3,
      title: "Update CRM for Build Corp",
      priority: "Low",
      status: "Done",
      assignee: "AI CRM",
      dueDate: "2026-08-06",
    },
    {
      id: 4,
      title: "Generate monthly report",
      priority: "High",
      status: "In Progress",
      assignee: "AI Analytics",
      dueDate: "2026-08-10",
    },
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Todo":
        return "bg-gray-100 text-gray-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "Done":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">✅ Tasks</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          + New Task
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition"
          >
            <div className="flex items-center gap-4">
              <input type="checkbox" className="w-5 h-5 rounded border-gray-300" />
              <div>
                <p className="font-medium text-gray-900">{task.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      task.status
                    )}`}
                  >
                    {task.status}
                  </span>
                  <span className="text-xs text-gray-500">🤖 {task.assignee}</span>
                  <span className="text-xs text-gray-400">📅 {task.dueDate}</span>
                </div>
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600">⋮</button>
          </div>
        ))}
      </div>
    </div>
  );
}