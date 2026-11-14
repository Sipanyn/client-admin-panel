export interface InboxItem {
  id: string;
  type: "ticket" | "message";
  sender: string;
  subject: string;
  preview: string;
  time: string;
  isRead: boolean;
  status?: "open" | "pending" | "resolved"; // For tickets
  href: string;
  createdAt: string;
}

export const ADMIN_INBOX_ITEMS: InboxItem[] = [
  {
    id: "inbox-1",
    type: "ticket",
    sender: "Sipan Younan",
    subject: "Order #5821 - Damage tabletop",
    preview:
      "The corner of the walnut dining table has a minor crack from shipping.",
    time: "10 mins ago",
    isRead: false,
    status: "open",
    href: "/admin/inbox/tickets/5821",
    createdAt: "2026-08-02T14:20:00Z",
  },
  {
    id: "inbox-2",
    type: "message",
    sender: "Reza Karimi",
    subject: "Pre-sale inquiry",
    preview: "Do you offer custom dimensions for the wood paneling orders?",
    time: "1 hour ago",
    isRead: false,
    href: "/admin/inbox/messages/pre-sale",
    createdAt: "2026-08-02T13:30:00Z",
  },
  {
    id: "inbox-3",
    type: "ticket",
    sender: "Sara Ahmadi",
    subject: "Refund request #4412",
    preview: "Processing issue during checkout, charged twice.",
    time: "Yesterday",
    isRead: true,
    status: "pending",
    href: "/admin/inbox/tickets/4412",
    createdAt: "2026-08-01T15:00:00Z",
  },
];
