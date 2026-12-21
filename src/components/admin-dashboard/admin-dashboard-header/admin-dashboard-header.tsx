// src/components/layout/AdDashHeader.tsx

import Logo from "@/base/logo/Logo";
import styles from "./admin-dashboard-header.module.css";

import { useGroupedSearchItems } from "@/hooks/useGroupedSearchItems ";
import { clx } from "@/utlities/clx";
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import { ADMIN_INBOX_ITEMS } from "@/constants/admin-inbox";
import { AdminNotificationsDropdown } from "@/base/admin-notifications-dropdown/admin-notifications-dropdown";
import { AdminInboxDropdown } from "@/base/admin-inbox-drop-down/admin-inbox-drop-down";
import { useAdminProfileStore } from "@/stores/useAdminProfileStore";
// Import the new optimized store and selector
import { useAdminNotificationsStore } from "@/stores/useAdminNotificationsStore";
import LanguageSwitch from "@/base/language-switch/language-switch";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export const AdDashHeader: React.FC<HeaderProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const user = useAdminProfileStore((state) => state.user);

  // OPTIMIZED: Using Zustand selector for unread count
  // This ensures AdDashHeader only re-renders when the count changes
  const unreadCount = useAdminNotificationsStore(
    (state) => state.items.filter((item) => !item.isRead).length,
  );

  const searchInputRef = useRef<HTMLInputElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const notifDropdownRef = useRef<HTMLDivElement>(null);
  const inboxDropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Count actual unread support items (amber badge)
  // Note: You should probably move ADMIN_INBOX_ITEMS to a Zustand store too eventually
  const unreadInboxCount = ADMIN_INBOX_ITEMS.filter(
    (item) => !item.isRead,
  ).length;

  // Keyboard shortcut for search focus (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close dropdowns on clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(target)
      ) {
        setIsProfileOpen(false);
      }
      if (
        notifDropdownRef.current &&
        !notifDropdownRef.current.contains(target)
      ) {
        setIsNotificationsOpen(false);
      }
      if (
        inboxDropdownRef.current &&
        !inboxDropdownRef.current.contains(target)
      ) {
        setIsInboxOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(searchQuery);
  };

  const { filteredItems, groupedItems } = useGroupedSearchItems(searchQuery);

  return (
    <header className="w-full h-16 bg-white border-b border-gray-100 px-6 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Logo */}
      <div
        onClick={() => navigate("/admin")}
        className={clx("cursor-pointer m-5 flex items-center")}
      >
        <Logo />
      </div>

      {/* Left: Search Bar */}
      <div className="relative w-80 max-w-md">
        <form onSubmit={handleSearchSubmit} className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <i className="bi bi-search text-gray-400 text-sm"></i>
          </div>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search anything..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onFocus={() => setIsSearchOpen(true)}
            onBlur={() => {
              setTimeout(() => setIsSearchOpen(false), 150);
            }}
            className="w-full pl-10 pr-12 py-2 bg-[#F8F9FA] text-gray-700 text-sm rounded-lg border border-gray-200/80 focus:border-wood-dark focus:bg-white focus:outline-none transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center h-5 px-1.5 border border-gray-200 rounded text-[10px] font-mono text-gray-400 bg-white pointer-events-none shadow-sm">
            ⌘K
          </kbd>
        </form>

        {/* Search Dropdown */}
        {isSearchOpen && (
          <div className="absolute left-0 top-full mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-xl z-40 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                Search Results
              </p>
            </div>

            <div
              className={clx(
                "max-h-72 overflow-y-auto",
                styles.custom_scrollBar,
              )}
            >
              {filteredItems.length > 0 ? (
                Object.entries(groupedItems).map(([category, items]) => (
                  <div key={category}>
                    <div className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-wood-dark">
                      {category}
                    </div>
                    {items.map((item, index) => (
                      <button
                        key={`${category}-${index}`}
                        type="button"
                        onClick={() => {
                          if (item.href) navigate(item.href);
                          setIsSearchOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-wood-dark transition-colors cursor-pointer group"
                      >
                        <i
                          className={`${item.icon} text-gray-400 group-hover:text-white`}
                        ></i>
                        <div>
                          <p className="text-sm font-medium text-gray-800 group-hover:text-white">
                            {item.label}
                          </p>
                          <p className="text-xs text-gray-500 group-hover:text-white">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ))
              ) : (
                <div className="px-4 py-6 text-sm text-gray-500 text-center">
                  No results found
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="flex items-center gap-1 rounded-xl border border-gray-100 bg-gray-50/70 p-1">
          <LanguageSwitch />
          {/* Storefront Link */}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title="View storefront"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-white hover:text-wood-dark hover:shadow-sm"
          >
            <i className="bi bi-globe2 text-[1.05rem]" />
          </a>

          {/* Support Inbox */}
          <div className="relative" ref={inboxDropdownRef}>
            <button
              type="button"
              onClick={() => {
                setIsInboxOpen((prev) => !prev);
                setIsNotificationsOpen(false);
                setIsProfileOpen(false);
              }}
              className={clx(
                "relative inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer",
                isInboxOpen
                  ? "bg-white text-wood-dark shadow-sm"
                  : "text-gray-500 hover:bg-white hover:text-wood-dark",
              )}
            >
              <i className="bi bi-chat-left-text text-[1.05rem]" />
              {unreadInboxCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-gray-50 bg-amber-500 px-1 text-[9px] font-bold text-white">
                  {unreadInboxCount > 9 ? "9+" : unreadInboxCount}
                </span>
              )}
            </button>
            {isInboxOpen && (
              <AdminInboxDropdown onClose={() => setIsInboxOpen(false)} />
            )}
          </div>

          {/* System Notifications */}
          <div className="relative" ref={notifDropdownRef}>
            <button
              type="button"
              onClick={() => {
                setIsNotificationsOpen((prev) => !prev);
                setIsInboxOpen(false);
                setIsProfileOpen(false);
              }}
              className={clx(
                "relative inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer",
                isNotificationsOpen
                  ? "bg-white text-wood-dark shadow-sm"
                  : "text-gray-500 hover:bg-white hover:text-wood-dark",
              )}
            >
              <i className="bi bi-bell text-[1.05rem]" />
              {unreadCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-gray-50 bg-red-500 px-1 text-[9px] font-bold text-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>
            {isNotificationsOpen && (
              <AdminNotificationsDropdown
                onClose={() => setIsNotificationsOpen(false)}
              />
            )}
          </div>
        </div>

        <div className="hidden h-7 w-px bg-gray-200 sm:block" />

        {/* User Profile */}
        <div className="relative" ref={profileDropdownRef}>
          <button
            type="button"
            onClick={() => {
              setIsProfileOpen((prev) => !prev);
              setIsNotificationsOpen(false);
              setIsInboxOpen(false);
            }}
            className={clx(
              "group flex items-center gap-2 rounded-xl p-1.5 transition-colors",
              isProfileOpen ? "bg-wood-dark" : "hover:bg-gray-50",
            )}
          >
            <img
              src={user.avatar}
              alt=""
              className="h-9 w-9 rounded-full object-cover ring-2 ring-gray-100"
            />
            <div className="hidden min-w-0 text-left md:block">
              <p
                className={clx(
                  "max-w-28 truncate text-sm font-semibold",
                  isProfileOpen ? "text-white" : "text-gray-700",
                )}
              >
                {user.name}
              </p>
              <p
                className={clx(
                  "text-[11px]",
                  isProfileOpen ? "text-white/70" : "text-gray-400",
                )}
              >
                {user.role}
              </p>
            </div>
            <i
              className={clx(
                "bi bi-chevron-down hidden text-[10px] transition-transform md:block",
                isProfileOpen ? "rotate-180 text-white" : "text-gray-400",
              )}
            />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-gray-100 bg-white py-1.5 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="border-b border-gray-100 px-4 py-3">
                <p className="text-xs font-medium text-gray-400 uppercase">
                  Signed in as
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-gray-800">
                  {user.name}
                </p>
                <p className="text-xs text-wood-dark">{user.role}</p>
              </div>
              <Link
                to="/admin/profile"
                onClick={() => setIsProfileOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-wood-dark"
              >
                <i className="bi bi-person text-base" /> My Profile
              </Link>
              <button
                onClick={() => {
                  navigate("/admin/settings");
                  setIsProfileOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-wood-dark cursor-pointer"
              >
                <i className="bi bi-gear text-base" /> Account Settings
              </button>
              <div className="my-1.5 border-t border-gray-100" />
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 cursor-pointer">
                <i className="bi bi-box-arrow-right text-base" /> Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
