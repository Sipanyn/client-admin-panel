import { create } from "zustand";
import { ADMIN_INBOX_ITEMS } from "@/constants/admin-inbox";
import type { InboxItem } from "@/constants/admin-inbox";

export interface MessageThreadItem {
  id: string;
  sender: string;
  role: "user" | "admin";
  content: string;
  timestamp: string;
}

interface InboxState {
  items: InboxItem[];
  selectedItemId: string | null;
  filterType: "all" | "ticket" | "message";
  filterStatus: "all" | "open" | "pending" | "resolved";
  searchQuery: string;
  // Threads simulation indexed by inboxItemId
  threads: Record<string, MessageThreadItem[]>;

  // Actions
  setSelectedItemId: (id: string | null) => void;
  setFilterType: (type: "all" | "ticket" | "message") => void;
  setFilterStatus: (status: "all" | "open" | "pending" | "resolved") => void;
  setSearchQuery: (query: string) => void;
  markAsRead: (id: string) => void;
  sendReply: (id: string, text: string) => void;
  updateTicketStatus: (
    id: string,
    status: "open" | "pending" | "resolved",
  ) => void;
}

// Initial mock conversations matching your mock data
const INITIAL_THREADS: Record<string, MessageThreadItem[]> = {
  "inbox-1": [
    {
      id: "m1",
      sender: "Sipan Younan",
      role: "user",
      content:
        "The corner of the walnut dining table has a minor crack from shipping. It looks like it took a hit on the side panel.",
      timestamp: "Today, 14:10",
    },
    {
      id: "m2",
      sender: "System Delivery Log",
      role: "user",
      content:
        "[Attached image: crack_corner.jpg] User uploaded an attachment.",
      timestamp: "Today, 14:12",
    },
  ],
  "inbox-2": [
    {
      id: "m3",
      sender: "Reza Karimi",
      role: "user",
      content:
        "Do you offer custom dimensions for the wood paneling orders? I need 120x80cm sheets.",
      timestamp: "Today, 13:30",
    },
  ],
  "inbox-3": [
    {
      id: "m4",
      sender: "Sara Ahmadi",
      role: "user",
      content:
        "Processing issue during checkout. I was charged twice for order #4412. Please verify and refund.",
      timestamp: "Yesterday, 15:00",
    },
    {
      id: "m5",
      sender: "Admin Support",
      role: "admin",
      content:
        "Hello Sara, looking into the transaction logs. I see the duplicate charge and am routing it to billing.",
      timestamp: "Yesterday, 16:30",
    },
  ],
};

export const useInboxStore = create<InboxState>((set, get) => ({
  items: ADMIN_INBOX_ITEMS,
  selectedItemId: "inbox-1", // Default select the first item
  filterType: "all",
  filterStatus: "all",
  searchQuery: "",
  threads: INITIAL_THREADS,

  setSelectedItemId: (id) => {
    set({ selectedItemId: id });
    if (id) {
      get().markAsRead(id);
    }
  },

  setFilterType: (type) => set({ filterType: type }),

  setFilterStatus: (status) => set({ filterStatus: status }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  markAsRead: (id) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, isRead: true } : item,
      ),
    }));
  },

  sendReply: (id, text) => {
    if (!text.trim()) return;

    const newReply: MessageThreadItem = {
      id: `reply-${Date.now()}`,
      sender: "Admin Support",
      role: "admin",
      content: text,
      timestamp: "Just now",
    };

    set((state) => {
      const updatedThread = [...(state.threads[id] || []), newReply];

      // Update snippet preview in list & make it read
      const updatedItems = state.items.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            preview: text,
            time: "Just now",
            isRead: true,
          };
        }
        return item;
      });

      return {
        threads: {
          ...state.threads,
          [id]: updatedThread,
        },
        items: updatedItems,
      };
    });
  },

  updateTicketStatus: (id, status) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, status } : item,
      ),
    }));
  },
}));
