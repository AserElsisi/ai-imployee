export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  avatar?: string;
}

export interface Task {
  id: string;
  type: string;
  status: "pending" | "executing" | "completed" | "failed";
  parameters: Record<string, any>;
  result?: Record<string, any>;
  error?: string;
  created_at: string;
  executed_at?: string;
}

export interface Agent {
  name: string;
  supported_tasks: string[];
}

export interface CommandResponse {
  success: boolean;
  task_id: string;
  task_type: string;
  result?: Record<string, any>;
  error?: string;
  status: string;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  company: string;
  status: "Active" | "Pending" | "Inactive";
  lastContact: string;
}

export interface Quotation {
  id: number;
  customer: string;
  amount: number;
  date: string;
  status: "Draft" | "Sent" | "Approved" | "Rejected";
}

export interface Invoice {
  id: number;
  customer: string;
  amount: number;
  date: string;
  status: "Paid" | "Unpaid" | "Overdue";
}

export interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  attendees: string[];
  status: "Upcoming" | "Scheduled" | "Completed";
}

export interface TaskItem {
  id: number;
  title: string;
  priority: "High" | "Medium" | "Low";
  status: "Todo" | "In Progress" | "Done";
  assignee: string;
  dueDate: string;
}