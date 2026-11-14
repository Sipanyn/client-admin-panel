import styles from "./admin-task-dialog.module.css";

// src/pages/admin/tasks/components/TaskDialog.tsx
import { useState, useEffect, useMemo } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { clx } from "@/utlities/clx";
import { useTasksStore } from "@/stores/useTasksStore";
import MultiSelect from "@/base/multi-select/multi-select";
import CustomSelect, {
  type SelectOption,
} from "@/base/custom-select/custom-select";
import type {
  Task,
  TaskStatus,
  TaskPriority,
  TaskLabel,
} from "@/components/types/types";

const PRIORITY_OPTIONS: SelectOption<TaskPriority>[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];

const LABEL_OPTIONS = [
  { value: "feature", label: "Feature", color: "#1d4ed8", bg: "#dbeafe" },
  { value: "bug", label: "Bug", color: "#dc2626", bg: "#fee2e2" },
  { value: "design", label: "Design", color: "#7c3aed", bg: "#ede9fe" },
  {
    value: "documentation",
    label: "Documentation",
    color: "#0891b2",
    bg: "#cffafe",
  },
  {
    value: "improvement",
    label: "Improvement",
    color: "#059669",
    bg: "#d1fae5",
  },
  { value: "urgent", label: "Urgent", color: "#d97706", bg: "#fef3c7" },
];

const ASSIGNEE_OPTIONS = [
  {
    value: "Sipan Younan",
    label: "Sipan Younan",
    initials: "SY",
    color: "#78716c",
  },
  {
    value: "Ava Mitchell",
    label: "Ava Mitchell",
    initials: "AM",
    color: "#78716c",
  },
  { value: "John Doe", label: "John Doe", initials: "JD", color: "#78716c" },
  {
    value: "Jane Smith",
    label: "Jane Smith",
    initials: "JS",
    color: "#78716c",
  },
];

type TaskDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task?: Task | null;
};

export default function TaskDialog({
  open,
  onOpenChange,
  task,
}: TaskDialogProps) {
  const addTask = useTasksStore((s) => s.addTask);
  const updateTask = useTasksStore((s) => s.updateTask);

  // Pull available dynamic statuses straight from the store
  const storeStatuses = useTasksStore((s) => s.statuses);

  const isEditMode = !!task;

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo" as TaskStatus,
    priority: "medium" as TaskPriority,
    labels: [] as TaskLabel[],
    assignees: [] as string[],
    dueDate: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Format store statuses to match SelectOption interface dynamically
  const statusOptions = useMemo<SelectOption<TaskStatus>[]>(() => {
    return storeStatuses.map((status) => ({
      value: status as TaskStatus,
      label: status.charAt(0).toUpperCase() + status.slice(1), // Capitalize label
    }));
  }, [storeStatuses]);

  useEffect(() => {
    if (isEditMode && task) {
      setForm({
        title: task.title,
        description: task.description || "",
        status: task.status,
        priority: task.priority,
        labels: task.labels,
        assignees: task.assignees
          ? task.assignees.map((a) => a.name)
          : task.assignee
            ? [task.assignee]
            : [],
        dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
      });
    } else {
      setForm({
        title: "",
        description: "",
        status: "todo",
        priority: "medium",
        labels: [],
        assignees: [],
        dueDate: "",
      });
    }
    setErrors({});
  }, [task, isEditMode, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setErrors({ title: "Title is required" });
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      labels: form.labels,
      assignee: form.assignees[0] || "",
      assigneeInitials: form.assignees[0]
        ? form.assignees[0].slice(0, 2).toUpperCase()
        : "??",
      assignees: form.assignees.map((name) => ({
        name,
        initials: name.slice(0, 2).toUpperCase(),
        color: "#78716c",
      })),
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : "",
    };

    if (isEditMode && task) {
      updateTask(task.id, payload);
    } else {
      addTask(payload);
    }

    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content
          onOpenAutoFocus={(e) => e.preventDefault()}
          className={clx(
            "fixed left-1/2 top-1/2 z-50 flex w-full max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col",
            "max-h-[90vh] overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl",
          )}
        >
          <Dialog.Title className="shrink-0 text-lg font-semibold text-gray-800">
            {isEditMode ? "Edit Task" : "Add New Task"}
          </Dialog.Title>

          <form
            onSubmit={handleSubmit}
            className="mt-5 flex min-h-0 flex-1 flex-col"
          >
            <div
              className={clx(
                "min-h-0 flex-1 overflow-y-auto pr-1",
                styles.custom_scrollBar,
              )}
            >
              <div className="flex flex-col gap-4 pb-2">
                {/* Title */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-wood focus:ring-1 focus:ring-wood/20 outline-none "
                  />
                  {errors.title && (
                    <p className="mt-1 text-xs text-red-400">{errors.title}</p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="min-h-20 w-full resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-wood focus:ring-1 focus:ring-wood/20 outline-none"
                  />
                </div>

                {/* Status/Priority Row */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Status Select */}
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-600">
                      Status
                    </label>
                    <CustomSelect
                      options={statusOptions}
                      value={form.status}
                      onChange={(value) => setForm({ ...form, status: value })}
                      className="text-sm"
                    />
                  </div>
                  {/* Priority Select */}
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-600">
                      Priority
                    </label>
                    <CustomSelect
                      options={PRIORITY_OPTIONS}
                      value={form.priority}
                      onChange={(value) =>
                        setForm({ ...form, priority: value })
                      }
                      className="text-sm"
                    />
                  </div>
                </div>

                {/* Labels */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-600">
                    Labels
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {LABEL_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          const exists = form.labels.includes(
                            opt.value as TaskLabel,
                          );
                          setForm({
                            ...form,
                            labels: exists
                              ? form.labels.filter((l) => l !== opt.value)
                              : [...form.labels, opt.value as TaskLabel],
                          });
                        }}
                        className={clx(
                          "rounded-lg px-2.5 py-1 text-xs font-medium transition",
                          form.labels.includes(opt.value as TaskLabel)
                            ? "bg-wood text-white"
                            : "bg-gray-100 text-gray-500",
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Assignees */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Assignees
                  </label>
                  <MultiSelect
                    options={ASSIGNEE_OPTIONS}
                    value={form.assignees}
                    onChange={(vals) => setForm({ ...form, assignees: vals })}
                    placeholder="Select assignees"
                  />
                </div>

                {/* Due Date */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm({ ...form, dueDate: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-wood focus:ring-1 focus:ring-wood/20 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 flex shrink-0 items-center justify-end gap-2.5 border-t border-gray-100 pt-4">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="rounded-xl px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
              </Dialog.Close>
              <button
                type="submit"
                className="rounded-xl bg-wood px-4 py-2 text-sm text-white hover:bg-wood-dark"
              >
                {isEditMode ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
