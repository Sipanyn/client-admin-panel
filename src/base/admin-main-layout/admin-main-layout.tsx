import styles from "./admin-main-layout.module.css";
import { AdDashHeader } from "@/components/admin-dashboard/admin-dashboard-header/admin-dashboard-header";
import AdDashSideBar from "@/components/admin-dashboard/ad-dash-side-bar/ad-dash-side-bar";
import { clx } from "@/utlities/clx";
import React, { useState } from "react";
import { Outlet } from "react-router-dom";

const AdminMainLayout = (): React.ReactElement => {
  const [sideMenuItemActive, setSideMenuItemActive] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const mainContentRef = React.useRef<HTMLElement>(null); // Corrected typing to HTMLElement

  return (
    <div
      className={clx(
        "grid h-dvh w-screen overflow-hidden bg-gray-50 transition-all duration-300",
        "grid-rows-[64px_1fr]",
        isSidebarOpen ? "grid-cols-[260px_1fr]" : "grid-cols-[70px_1fr]",
      )}
    >
      <header className="col-start-1 col-end-3 row-start-1 row-end-2 z-30 border-b border-gray-200 bg-white">
        <AdDashHeader />
      </header>

      <aside className="col-start-1 col-end-2 row-start-2 row-end-3 min-h-0 z-20 relative border-r border-gray-200 bg-white">
        <AdDashSideBar
          sideMenuItemActive={sideMenuItemActive}
          setSideMenuItemActive={setSideMenuItemActive}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      </aside>


      <main
        ref={mainContentRef}
        id="admin-main-scrollable-content"
        className={clx(
          "col-start-2 col-end-3 row-start-2 row-end-3 min-h-0 overflow-y-auto relative z-10 p-6",
          styles.custom_scrollBar,
        )}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default AdminMainLayout;
