// import styles from './admin-dashboard-manufacturers.module.css';

import AddManufacturerModal from "@/base/add-manufacturer-modal/add-manufacturer-modal";
import AdminManufacturersHeader from "@/components/admin-dashboard/admin-manufacturers-header/admin-manufacturers-header";
import AdminManufacturersTable from "@/components/admin-dashboard/admin-manufacturers-table/admin-manufacturers-table";
import { useAllManufacturersStore } from "@/stores/useAllManufacturersStore";
import { useEffect, useState } from "react";

const AdminDashboardManufacturers = (): React.ReactElement => {
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);

  // استخراج متد createManufacturer از استور Zustand برای افزودن داده جدید
  const {
    manufacturers,
    fetchManufacturers,
    removeManufacturer,
    createManufacturer,
    loading,
  } = useAllManufacturersStore();

  useEffect(() => {
    fetchManufacturers();
  }, [fetchManufacturers]);

  const handleAddManufacturer = async (data: {
    name: string;
    ceoName: string;
    email: string;
    phone: string;
    address: string;
  }) => {
    try {
      await createManufacturer(data);
    } catch (error) {
      console.error("Failed to add manufacturer:", error);
    }
  };

  const filteredManufacturers = manufacturers.filter((item) =>
    [item.name, item.ceoName, item.email, item.phone, item.address]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="w-full rounded-xl bg-white dark:bg-neutral-900 p-4 flex flex-col gap-6">
      <AdminManufacturersHeader
        search={search}
        setSearch={setSearch}
        onAddClick={() => setOpenModal(true)}
      />

      {loading ? (
        <div className="rounded-2xl bg-white dark:bg-neutral-800 p-6 shadow-sm flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-wood-dark"></div>
        </div>
      ) : (
        <AdminManufacturersTable
          manufacturers={filteredManufacturers}
          onDelete={removeManufacturer}
        />
      )}

      {/* اتصال پروپ‌ها به مقادیر درست در استیت کامپوننت */}
      <AddManufacturerModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleAddManufacturer}
      />
    </div>
  );
};

export default AdminDashboardManufacturers;
