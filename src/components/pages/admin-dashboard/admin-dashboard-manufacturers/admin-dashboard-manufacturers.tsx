import AddManufacturerModal from "@/base/add-manufacturer-modal/add-manufacturer-modal";
import CredentialsDialog from "@/base/credentials-dialog/credentials-dialog";
import AdminManufacturersHeader from "@/components/admin-dashboard/admin-manufacturers-header/admin-manufacturers-header";
import AdminManufacturersTable from "@/components/admin-dashboard/admin-manufacturers-table/admin-manufacturers-table";
import { ApiError } from "@/lib/staff/client";
import {
  useAllManufacturersStore,
  type Manufacturer,
  type ManufacturerInput,
} from "@/stores/useAllManufacturersStore";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

const CODES = ["load_failed", "create_failed", "delete_failed"];

const AdminDashboardManufacturers = (): React.ReactElement => {
  const { t } = useTranslation("admin");
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState<Manufacturer | null>(null);
  const [created, setCreated] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const {
    manufacturers,
    fetchManufacturers,
    removeManufacturer,
    createManufacturer,
    updateManufacturer,
    loading,
    error,
    clearError,
  } = useAllManufacturersStore();

  useEffect(() => {
    fetchManufacturers();
  }, [fetchManufacturers]);

  // The store keeps a code for generic failures and the server's own text for 4xx ones.
  const errorText = (message: string) =>
    CODES.includes(message) ? t(`manufacturers.${message}`) : message;

  const closeModal = () => {
    setOpenModal(false);
    setEditing(null);
  };

  const handleSave = async (data: ManufacturerInput) => {
    try {
      if (editing) {
        await updateManufacturer(editing.id, {
          name: data.name,
          phone: data.phone,
        });
        toast.success(t("manufacturers.updated"));
      } else {
        setCreated(await createManufacturer(data)); // password is shown once
      }
    } catch (err) {
      toast.error(
        err instanceof ApiError && err.status < 500
          ? err.message
          : t(
              editing
                ? "manufacturers.updateFailed"
                : "manufacturers.create_failed",
            ),
      );
      throw err; // keeps the form open
    }
  };

  const handleDelete = async (id: string) => {
    await removeManufacturer(id);
    if (!useAllManufacturersStore.getState().error)
      toast.success(t("manufacturers.deleted"));
  };

  const filteredManufacturers = manufacturers.filter((item) =>
    [item.name, item.email, item.phone]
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

      {error && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400"
        >
          <span>{errorText(error)}</span>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                clearError();
                fetchManufacturers();
              }}
              className="cursor-pointer underline"
            >
              {t("manufacturers.tryAgain")}
            </button>
            <button
              type="button"
              onClick={clearError}
              className="cursor-pointer"
              aria-label={t("manufacturers.dismiss")}
            >
              <i className="bi bi-x-lg" />
            </button>
          </div>
        </div>
      )}

      {loading && manufacturers.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-neutral-800 p-6 shadow-sm flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-wood-dark"></div>
        </div>
      ) : (
        <AdminManufacturersTable
          manufacturers={filteredManufacturers}
          onDelete={handleDelete}
          onEdit={(manufacturer) => {
            setEditing(manufacturer);
            setOpenModal(true);
          }}
        />
      )}

      <AddManufacturerModal
        isOpen={openModal}
        manufacturer={editing}
        onClose={closeModal}
        onSubmit={handleSave}
      />

      <CredentialsDialog
        open={created !== null}
        onOpenChange={(open) => {
          if (!open) setCreated(null);
        }}
        email={created?.email ?? ""}
        password={created?.password ?? ""}
      />
    </div>
  );
};

export default AdminDashboardManufacturers;
