// import styles from "./admin-inbox-details-container.module.css";

import React from "react";
import type { InboxItem } from "@/constants/admin-inbox";

// Component Imports
import { AdminInboxHeader } from "@/base/admin-inbox-header/admin-inbox-header";
import { AdminChatPane } from "@/base/admin-chat-pane/admin-chat-pane";
import { AdminInboxContextSidebar } from "@/base/admin-inbox-context-sidebar/admin-inbox-context-sidebar";
import { AdminInboxEmptyState } from "@/base/admin-inbox-empty-state/admin-inbox-empty-state";

interface AdminInboxDetailsContainerProps {
  selectedItem: InboxItem | null;
  activeThread: any[]; // Keep standard with your thread data model
  replyText: string;
  setReplyText: (text: string) => void;
  handleSend: () => void;
  updateTicketStatus: (
    id: string,
    status: "open" | "pending" | "resolved",
  ) => void;
  isFa?: boolean;
}

export const AdminInboxDetailsContainer: React.FC<
  AdminInboxDetailsContainerProps
> = ({
  selectedItem,
  activeThread,
  replyText,
  setReplyText,
  handleSend,
  updateTicketStatus,
  isFa = false,
}) => {
  return (
    <div className="flex flex-1 bg-slate-50">
      {selectedItem ? (
        <div className="flex flex-1 flex-col">
          {/* Thread Header */}
          <AdminInboxHeader
            selectedItem={selectedItem}
            updateTicketStatus={updateTicketStatus}
          />

          {/* Split Content Grid */}
          <div className="flex flex-1 overflow-hidden">
            {/* Chat Column Pane */}
            <AdminChatPane
              selectedItem={selectedItem}
              activeThread={activeThread}
              replyText={replyText}
              onReplyTextChange={setReplyText}
              onSendReply={handleSend}
            />

            {/* Context Sidebar */}
            <AdminInboxContextSidebar selectedItem={selectedItem} isFa={isFa} />
          </div>
        </div>
      ) : (
        <AdminInboxEmptyState />
      )}
    </div>
  );
};
