import styles from "./admin-inbox-context-sidebar.module.css";

import React from "react";
import { clx } from "@/utlities/clx";
import type { InboxItem } from "@/constants/admin-inbox";

interface AdminInboxContextSidebarProps {
  selectedItem: InboxItem;
  isFa?: boolean;
}

export const AdminInboxContextSidebar: React.FC<
  AdminInboxContextSidebarProps
> = ({ selectedItem, isFa = false }) => {
  return (
    <div
      className={clx(
        "w-75 bg-white p-6 overflow-y-auto hidden xl:block border-slate-200",
        isFa ? "border-r" : "border-l",
        styles.custom_scrollBar,
      )}
    >
      {/* Profile Section */}
      <div className="mb-6">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
          Customer Profile
        </h3>
        <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors duration-200">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-tr from-amber-500 to-amber-600 text-white font-bold shadow-sm">
            {selectedItem.sender.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <h4 className="font-semibold text-slate-900 text-sm truncate">
              {selectedItem.sender}
            </h4>
            <span className="text-xs text-slate-400 font-medium">
              Registered Customer
            </span>
          </div>
        </div>
      </div>

      <hr className="border-slate-100 my-5" />

      {/* Contextual Orders / Details Section */}
      <div>
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
          Contextual Details
        </h3>

        {selectedItem.subject.includes("5821") ? (
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/60 shadow-sm">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-slate-800">Order #5821</span>
                <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700">
                  Delivered
                </span>
              </div>
              <p className="text-xs font-medium text-slate-600">
                1x Solid Walnut Dining Table
              </p>
              <div className="mt-3 pt-2 border-t border-slate-200/50 flex justify-between items-center">
                <span className="text-[11px] text-slate-400">Total:</span>
                <span className="text-xs font-bold text-slate-900">
                  $1,450.00
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 text-center text-slate-400 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
            <i className="bi bi-file-earmark-break text-lg mb-1" />
            <span className="text-xs font-medium italic">
              No active order linked.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
