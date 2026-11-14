// import styles from './admin-dahboard-settings-header.module.css';

const AdminDahboardSettingsHeader = (): React.ReactElement => {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        </div>

        <p className="mt-1 text-sm text-gray-500">
          Adjust core workspace settings, financial integrations, AI model
          configurations, and system notifications.
        </p>
      </div>
    </div>
  );
};

export default AdminDahboardSettingsHeader;
