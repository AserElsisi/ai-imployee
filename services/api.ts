const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface Task {
  id: string;
  type: string;
  status: "pending" | "executing" | "completed" | "failed";
  parameters: Record<string, any>;
  result?: Record<string, any>;
  error?: string;
  created_at: string;
}

export interface CommandResponse {
  success: boolean;
  task_id: string;
  task_type: string;
  result?: Record<string, any>;
  error?: string;
  status: string;
}

// تخزين مؤقت في الـ Frontend
let localTasks: Task[] = [];

export const api = {
  // تنفيذ أمر
  executeCommand: async (command: string): Promise<CommandResponse> => {
    try {
      const response = await fetch(`${API_BASE_URL}/execute`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ command }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // حفظ في التخزين المحلي
      if (data.success) {
        localTasks.push({
          id: data.task_id,
          type: data.task_type,
          status: data.status as any,
          parameters: { command },
          result: data.result,
          created_at: new Date().toISOString(),
        });
      }
      
      return data;
    } catch (error) {
      // محاكاة الرد لو الـ Backend مش شغال
      const mockTaskId = Date.now().toString();
      const mockResponse = {
        success: true,
        task_id: mockTaskId,
        task_type: "mock_task",
        result: { message: `✅ Mock: "${command}" executed!` },
        status: "completed"
      };
      
      localTasks.push({
        id: mockTaskId,
        type: "mock_task",
        status: "completed",
        parameters: { command },
        result: mockResponse.result,
        created_at: new Date().toISOString(),
      });
      
      return mockResponse;
    }
  },

  // جلب تاريخ المهام
  getHistory: async (): Promise<{ tasks: Task[]; count: number }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/history`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      // لو الـ Backend مش شغال، استخدم التخزين المحلي
      return {
        tasks: localTasks,
        count: localTasks.length
      };
    }
  },

  // جلب قائمة الـ Agents
  getAgents: async (): Promise<{ agents: string[] }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/agents`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      return { agents: ["Email Agent", "CRM Agent", "Quotation Agent", "Invoice Agent"] };
    }
  },
};