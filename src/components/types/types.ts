export interface AddressData {
  id: string;
  country: string;
  province: string;
  street: string;
  city: string;
  street2: string;
  postalCode: string;
  receiverName: string;
  receiverPhone: string;
  isDefault: boolean;
}
export type AdminNotificationItem = {
  id: string;
  title: string;
  description?: string;
  time: string;
  icon: "mail" | "user" | "file" | "order" | "alert";
  href?: string;
  isRead: boolean;
  createdAt: string;
};

export type NotificationType = "order" | "user" | "security" | "system";

export type NotificationSeverity = "info" | "warning" | "error" | "success";

export type NotificationFilter =
  | "all"
  | "unread"
  | "orders"
  | "users"
  | "security"
  | "system";

export interface AdminNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  severity: NotificationSeverity;
  actionLabel?: string;
  actionHref: string;
}

export type TaskStatus = string;

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export type TaskLabel =
  | "feature"
  | "bug"
  | "improvement"
  | "documentation"
  | "urgent"
  | "design";

export interface Task {
  id: string;
  title: string;
  description: string; // optional — not every task needs a long description
  status: TaskStatus;
  priority: TaskPriority;
  labels: TaskLabel[]; // typed union — safer than string[]
  assignee: string; // full name
  dueDate?: string; // ISO string, optional
  createdAt: string;
  updatedAt: string;
  project?: string; // optional project grouping
  estimatedHours?: number;
  actualHours?: number;
  assigneeInitials: string;
}

export interface TaskColumn {
  id: TaskStatus;
  title: string;
  color: string; // background color for the column
  dotColor: string; // dot indicator color
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  labels: TaskLabel[];

  assignees: Assignee[];

  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Assignee {
  name: string;
  initials: string;
  color?: string;
}

//faq
export type FAQCategory =
  | "all"
  | "ordering-shipping"
  | "custom-furniture"
  | "materials-care"
  | "returns-warranty"
  | "account-billing";

export interface FAQCategoryTab {
  id: FAQCategory;
  label: string;
}

export interface FAQItem {
  id: string;
  category: Exclude<FAQCategory, "all">;
  question: string;
  answer: string;
  bulletPoints?: string[];
  footerNote?: string;
}
