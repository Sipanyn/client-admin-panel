import { useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import { useTasksStore } from "@/stores/useTasksStore";
import { clx } from "@/utlities/clx";
import type {
  TaskStatus,
  TaskPriority,
  TaskLabel,
} from "@/components/types/types";
import { AdminManageOptionsModal } from "@/base/admin-manage-options-modal/admin-manage-options-modal";

const PRIORITY_OPTIONS: {
  value: TaskPriority;
  label: string;
}[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];

const LABEL_OPTIONS: {
  value: TaskLabel;
  label: string;
}[] = [
  { value: "feature", label: "Feature" },
  { value: "bug", label: "Bug" },
  { value: "design", label: "Design" },
  { value: "documentation", label: "Documentation" },
  { value: "improvement", label: "Improvement" },
  { value: "urgent", label: "Urgent" },
];

export default function TaskFilters() {
  const filters = useTasksStore((state) => state.filters);
  const tasks = useTasksStore((state) => state.tasks);
  const statuses = useTasksStore((state) => state.statuses);

  const setSearch = useTasksStore((state) => state.setSearch);
  const toggleStatusFilter = useTasksStore((state) => state.toggleStatusFilter);
  const togglePriorityFilter = useTasksStore(
    (state) => state.togglePriorityFilter,
  );
  const toggleLabelFilter = useTasksStore((state) => state.toggleLabelFilter);
  const clearFilters = useTasksStore((state) => state.clearFilters);

  const addStatus = useTasksStore((state) => state.addStatus);
  const deleteStatus = useTasksStore((state) => state.deleteStatus);

  const [isManageStatusOpen, setIsManageStatusOpen] = useState(false);

  const usedStatusesSet = useMemo(() => {
    return new Set(tasks.map((task) => task.status.trim().toLowerCase()));
  }, [tasks]);

  const hasActiveFilters =
    filters.status.length > 0 ||
    filters.priority.length > 0 ||
    filters.labels.length > 0 ||
    filters.assignee !== "";

  const handleAddStatus = (name: string) => {
    const result = addStatus(name);
    const trimmedName = name.trim();

    if (!result.success) {
      switch (result.reason) {
        case "EMPTY":
          toast.error("Status name cannot be empty.");
          break;

        case "DUPLICATE":
          toast.error(`Status "${trimmedName}" already exists.`);
          break;

        default:
          toast.error("Unable to add status.");
      }

      return;
    }

    toast.success(`Status "${trimmedName}" added.`);
  };

  const handleDeleteStatus = (name: string) => {
    const result = deleteStatus(name);
    const trimmedName = name.trim();

    if (!result.success) {
      switch (result.reason) {
        case "EMPTY":
          toast.error("Status name cannot be empty.");
          break;

        case "IN_USE":
          toast.error(
            `Cannot delete "${trimmedName}". It is currently in use.`,
          );
          break;

        case "NOT_FOUND":
          toast.error(`Status "${trimmedName}" was not found.`);
          break;

        default:
          toast.error("Unable to delete status.");
      }

      return;
    }

    toast.success(`Status "${trimmedName}" removed.`);
  };

  return (
    <>
      <div className="flex w-full flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative min-w-[200px] max-w-[240px] flex-1">
            <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400" />

            <input
              type="text"
              value={filters.search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tasks..."
              className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm text-gray-700 outline-none transition-colors placeholder:text-gray-400 focus:border-wood focus:ring-1 focus:ring-wood/20"
            />
          </div>

          {/* Status Filter */}
          <div className="group relative">
            <button
              type="button"
              className={clx(
                "flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                filters.status.length > 0
                  ? "border-wood bg-wood/5 text-wood"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300",
              )}
            >
              <i className="bi bi-funnel text-xs" />
              Status
              {filters.status.length > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-wood px-1 text-[9px] font-bold text-white">
                  {filters.status.length}
                </span>
              )}
            </button>

            <div className="absolute left-0 top-full z-20 mt-1 hidden w-44 rounded-xl border border-gray-100 bg-white p-1.5 shadow-lg group-hover:block">
              {statuses.map((status) => (
                <label
                  key={status}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={filters.status.includes(status as TaskStatus)}
                    onChange={() => toggleStatusFilter(status as TaskStatus)}
                    className="accent-wood"
                  />

                  {status}
                </label>
              ))}
            </div>
          </div>

          {/* Priority Filter */}
          <div className="group relative">
            <button
              type="button"
              className={clx(
                "flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                filters.priority.length > 0
                  ? "border-wood bg-wood/5 text-wood"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300",
              )}
            >
              <i className="bi bi-flag text-xs" />
              Priority
              {filters.priority.length > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-wood px-1 text-[9px] font-bold text-white">
                  {filters.priority.length}
                </span>
              )}
            </button>

            <div className="absolute left-0 top-full z-20 mt-1 hidden w-44 rounded-xl border border-gray-100 bg-white p-1.5 shadow-lg group-hover:block">
              {PRIORITY_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={filters.priority.includes(option.value)}
                    onChange={() => togglePriorityFilter(option.value)}
                    className="accent-wood"
                  />

                  {option.label}
                </label>
              ))}
            </div>
          </div>

          {/* Labels Filter */}
          <div className="group relative">
            <button
              type="button"
              className={clx(
                "flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                filters.labels.length > 0
                  ? "border-wood bg-wood/5 text-wood"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300",
              )}
            >
              <i className="bi bi-tag text-xs" />
              Labels
              {filters.labels.length > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-wood px-1 text-[9px] font-bold text-white">
                  {filters.labels.length}
                </span>
              )}
            </button>

            <div className="absolute left-0 top-full z-20 mt-1 hidden w-44 rounded-xl border border-gray-100 bg-white p-1.5 shadow-lg group-hover:block">
              {LABEL_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={filters.labels.includes(option.value)}
                    onChange={() => toggleLabelFilter(option.value)}
                    className="accent-wood"
                  />

                  {option.label}
                </label>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="h-11 rounded-xl px-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Manage Statuses */}
        <button
          type="button"
          onClick={() => setIsManageStatusOpen(true)}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-xl bg-wood px-4 text-xs font-medium text-white transition hover:bg-wood-dark"
        >
          <i className="bi bi-gear-wide-connected" />
          Manage Statuses
        </button>
      </div>

      <AdminManageOptionsModal
        isOpen={isManageStatusOpen}
        onClose={() => setIsManageStatusOpen(false)}
        title="Manage Statuses"
        inputLabel="Add New Status"
        inputPlaceholder="Enter status name..."
        items={statuses}
        usedItems={usedStatusesSet}
        onAddItem={handleAddStatus}
        onDeleteItem={handleDeleteStatus}
        addButtonText="Add"
        emptyText="No statuses available yet."
        usedBadgeText="In use"
        availableBadgeText="Available"
        cannotDeleteText="Cannot delete status in use"
        deleteTitleText="Delete status"
      />
    </>
  );
}
