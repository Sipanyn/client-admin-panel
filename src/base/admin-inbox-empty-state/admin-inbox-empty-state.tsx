// import styles from './admin-inbox-empty-state.module.css';

import React from "react";

export const AdminInboxEmptyState: React.FC = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-slate-400 bg-slate-50">
      <i className="bi bi-chat-left-dots text-5xl mb-4 text-slate-300" />
      <p className="text-sm font-semibold tracking-wide text-slate-500">
        Select a ticket or message to start chatting
      </p>
    </div>
  );
};
