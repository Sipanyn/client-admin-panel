// import styles from './admin-dashboard-settings.module.css';

import AdminDahboardSettingsHeader from "@/base/admin-dahboard-settings-header/admin-dahboard-settings-header";
import AdDashSettingTabs from "../../../admin-dashboard/admin-dashboard-setting-tabs/admin-dashboard-setting-tabs";

const AdminDashboardSettings = (): React.ReactElement => {
  return (
    <div className="space-y-6">
      <AdminDahboardSettingsHeader />
      <AdDashSettingTabs />
    </div>
  );
};

export default AdminDashboardSettings;
