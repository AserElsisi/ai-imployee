"use client";

import { useState, useEffect } from "react";
import { api, Task } from "../../services/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHistory,
  faCheckCircle,
  faClock,
  faExclamationTriangle,
  faSpinner,
  faRefresh,
} from "@fortawesome/free-solid-svg-icons";

export default function HistoryPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getHistory();
      console.log("History data:", data);
      setTasks(data.tasks || []);
    } catch (error) {
      console.error("Error fetching history:", error);
      setError("Failed to load history. Please check if the backend is running.");
      // بيانات وهمية للتجربة
      setTasks([
        {
          id: "1",
          type: "send_email",
          status: "completed",
          parameters: { recipient: "John Doe", subject: "Test Email" },
          result: { message: "Email sent successfully" },
          created_at: new Date().toISOString(),
        },
        {
          id: "2",
          type: "create_quotation",
          status: "pending",
          parameters: { customer: "Tech Solutions", amount: 25000 },
          created_at: new Date().toISOString(),
        },
        {
          id: "3",
          type: "generate_invoice",
          status: "failed",
          parameters: { customer: "Build Corp", amount: 42000 },
          error: "Payment method not found",
          created_at: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "completed":
        return { 
          color: "bg-green-100 text-green-700 border-green-200", 
          icon: faCheckCircle,
          label: "Completed"
        };
      case "executing":
        return { 
          color: "bg-yellow-100 text-yellow-700 border-yellow-200", 
          icon: faClock,
          label: "Executing"
        };
      case "failed":
        return { 
          color: "bg-red-100 text-red-700 border-red-200", 
          icon: faExclamationTriangle,
          label: "Failed"
        };
      default:
        return { 
          color: "bg-gray-100 text-gray-700 border-gray-200", 
          icon: faClock,
          label: "Pending"
        };
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <FontAwesomeIcon icon={faSpinner} className="text-blue-500 text-4xl animate-spin" />
        <p className="text-gray-500">Loading history...</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-3">
            <FontAwesomeIcon icon={faHistory} className="text-cyan-500" />
            Task History
          </h1>
          <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
            {tasks.length} tasks executed
            {error && (
              <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                ⚠️ {error}
              </span>
            )}
          </p>
        </div>
        <button
          onClick={fetchHistory}
          className="px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300 flex items-center gap-2 text-sm"
        >
          <FontAwesomeIcon icon={faRefresh} className="text-gray-400" />
          Refresh
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100/50 p-12 text-center">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-gray-900">No Tasks Yet</h3>
          <p className="text-gray-500 mt-2">Tasks will appear here once you start using the AI</p>
          <button className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition">
            Go to Dashboard
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="bg-linear-to-r from-gray-50 to-gray-100/50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Parameters
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created At
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {tasks.map((task) => {
                  const statusConfig = getStatusConfig(task.status);
                  return (
                    <tr key={task.id} className="hover:bg-gray-50/50 transition group">
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="text-sm font-mono text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
                          {task.id.substring(0, 8)}...
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="text-sm text-gray-900 capitalize">
                          {task.type.replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${statusConfig.color}`}
                        >
                          <FontAwesomeIcon icon={statusConfig.icon} className="text-[10px]" />
                          {statusConfig.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-sm text-gray-500">
                        {task.parameters && Object.keys(task.parameters).length > 0
                          ? Object.entries(task.parameters)
                              .map(([k, v]) => `${k}: ${v}`)
                              .join(", ")
                          : "-"}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-sm text-gray-500">
                        {new Date(task.created_at).toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-sm">
                        {task.status === "completed" ? (
                          <span className="text-green-600 flex items-center gap-1">
                            <FontAwesomeIcon icon={faCheckCircle} className="text-xs" />
                            Success
                          </span>
                        ) : task.status === "failed" ? (
                          <span className="text-red-600 flex items-center gap-1">
                            <FontAwesomeIcon icon={faExclamationTriangle} className="text-xs" />
                            {task.error || "Failed"}
                          </span>
                        ) : (
                          <span className="text-yellow-600 flex items-center gap-1">
                            <FontAwesomeIcon icon={faClock} className="text-xs" />
                            Pending
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}