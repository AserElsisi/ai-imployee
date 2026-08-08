"use client";

import { useState } from "react";

interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  attendees: string[];
  status: "Upcoming" | "Scheduled" | "Completed";
}

export default function Sidebar5() {
  const [meetings] = useState<Meeting[]>([
    {
      id: 1,
      title: "Team Sync",
      date: "Today",
      time: "3:00 PM",
      attendees: ["Ahmed", "Sara", "Khaled"],
      status: "Upcoming",
    },
    {
      id: 2,
      title: "Client: Ahmed",
      date: "Tomorrow",
      time: "11:00 AM",
      attendees: ["Ahmed", "Nora"],
      status: "Scheduled",
    },
    {
      id: 3,
      title: "Board Meeting",
      date: "2026-08-10",
      time: "10:00 AM",
      attendees: ["CEO", "CTO", "CFO"],
      status: "Scheduled",
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Upcoming":
        return "bg-green-100 text-green-800";
      case "Scheduled":
        return "bg-blue-100 text-blue-800";
      case "Completed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">📅 Meetings</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          + Schedule Meeting
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {meetings.map((meeting) => (
          <div
            key={meeting.id}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                  📌
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{meeting.title}</h3>
                  <p className="text-sm text-gray-600">
                    {meeting.date} at {meeting.time}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500">👥</span>
                    <span className="text-xs text-gray-600">
                      {meeting.attendees.join(", ")}
                    </span>
                  </div>
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  meeting.status
                )}`}
              >
                {meeting.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}