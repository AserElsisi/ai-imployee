"use client";

import { useState } from "react";

interface Setting {
  id: number;
  label: string;
  description: string;
  type: "toggle" | "select" | "input";
  value: any;
  options?: string[];
}

export default function Sidebar8() {
  const [settings, setSettings] = useState<Setting[]>([
    {
      id: 1,
      label: "AI Model",
      description: "Currently using GPT-4",
      type: "select",
      value: "GPT-4",
      options: ["GPT-4", "Claude", "Gemini"],
    },
    {
      id: 2,
      label: "Notifications",
      description: "Email and in-app notifications",
      type: "toggle",
      value: true,
    },
    {
      id: 3,
      label: "Theme",
      description: "Dark mode available",
      type: "select",
      value: "Light",
      options: ["Light", "Dark"],
    },
    {
      id: 4,
      label: "Language",
      description: "Interface language",
      type: "select",
      value: "English",
      options: ["English", "Arabic", "French"],
    },
    {
      id: 5,
      label: "Auto-save",
      description: "Automatically save all work",
      type: "toggle",
      value: true,
    },
    {
      id: 6,
      label: "API Key",
      description: "Your OpenAI API key",
      type: "input",
      value: "sk-...",
    },
  ]);

  const handleToggle = (id: number) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, value: !setting.value } : setting
      )
    );
  };

  const handleSelect = (id: number, value: string) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, value } : setting
      )
    );
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">⚙️ Settings</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Save All
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          {settings.map((setting) => (
            <div
              key={setting.id}
              className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
            >
              <div>
                <p className="font-medium text-gray-900">{setting.label}</p>
                <p className="text-sm text-gray-600">{setting.description}</p>
              </div>

              {setting.type === "toggle" && (
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={setting.value}
                    onChange={() => handleToggle(setting.id)}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              )}

              {setting.type === "select" && (
                <select
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={setting.value}
                  onChange={(e) => handleSelect(setting.id, e.target.value)}
                >
                  {setting.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              )}

              {setting.type === "input" && (
                <input
                  type="text"
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
                  value={setting.value}
                  onChange={(e) => handleSelect(setting.id, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>

        <button className="mt-6 w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Save Settings
        </button>
      </div>
    </div>
  );
}