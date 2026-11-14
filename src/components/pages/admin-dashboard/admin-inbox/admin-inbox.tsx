// AdminInbox.tsx
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { useInboxStore } from "@/stores/useInboxStore";
import { clx } from "@/utlities/clx";

import styles from "./admin-inbox.module.css";
import { AdminInboxSidebar } from "@/base/admin-inbox-sidebar/admin-inbox-sidebar";
import { AdminInboxDetailsContainer } from "@/components/admin-dashboard/admin-inbox-details-container/admin-inbox-details-container";

const AdminInbox = () => {
  const { i18n } = useTranslation();
  const isFa = i18n.language === "fa";

  const [replyText, setReplyText] = useState("");

  const {
    items,
    threads,
    selectedItemId,
    filterType,
    filterStatus,
    searchQuery,
    setSelectedItemId,
    setFilterType,
    setFilterStatus,
    setSearchQuery,
    sendReply,
    updateTicketStatus,
  } = useInboxStore();

  const selectedItem = useMemo(
    () => items.find((item) => item.id === selectedItemId) ?? null,
    [items, selectedItemId],
  );

  const activeThread = useMemo(() => {
    if (!selectedItemId) return [];

    return threads[selectedItemId] ?? [];
  }, [selectedItemId, threads]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSearch =
        !normalizedQuery ||
        item.sender.toLowerCase().includes(normalizedQuery) ||
        item.subject.toLowerCase().includes(normalizedQuery);

      const matchesType = filterType === "all" || item.type === filterType;

      const matchesStatus =
        filterStatus === "all" ||
        (item.type === "ticket" && item.status === filterStatus);

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [filterStatus, filterType, items, searchQuery]);

  const handleSend = () => {
    if (!selectedItemId || !replyText.trim()) return;

    sendReply(selectedItemId, replyText.trim());
    setReplyText("");
  };

  return (
    <section
      dir={isFa ? "rtl" : "ltr"}
      className={clx(
        "flex h-full min-h-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm",
        styles.adminInbox,
      )}
    >
      <AdminInboxSidebar
        items={filteredItems}
        selectedItemId={selectedItemId}
        filterType={filterType}
        filterStatus={filterStatus}
        searchQuery={searchQuery}
        isFa={isFa}
        onSelectItem={setSelectedItemId}
        onFilterTypeChange={setFilterType}
        onFilterStatusChange={setFilterStatus}
        onSearchQueryChange={setSearchQuery}
      />

      <AdminInboxDetailsContainer
        selectedItem={selectedItem}
        activeThread={activeThread}
        replyText={replyText}
        setReplyText={setReplyText}
        handleSend={handleSend}
        updateTicketStatus={updateTicketStatus}
        isFa={isFa}
      />
    </section>
  );
};

export default AdminInbox;
