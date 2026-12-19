import type { LucideIcon } from "lucide-react";

export type TicketStatus =
  | "Open"
  | "In Progress"
  | "Pending"
  | "Resolved";

export type TicketPriority = "Low" | "Medium" | "High" | "Urgent";

export interface Ticket {
  id: string;
  subject: string;
  customer: string;
  email: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignee: string;
  createdAt: string;
}
export interface TicketTableProps {
  tickets: Ticket[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  totalTickets: number;
  status: "Active" | "Inactive";
}

export interface StatCardProps {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: LucideIcon;
  color: string;
}