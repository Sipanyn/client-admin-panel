// src/pages/admin/tasks/components/TaskStats.tsx

import { useTasksStore } from "@/stores/useTasksStore";

export default function AdminTaskStats() {
  // Subscribe directly to tasks state - this triggers re-render on any task change
  const tasks = useTasksStore((s) => s.tasks);

  // Compute stats locally
  const now = new Date();
  const stats = {
    total: tasks.length,
    done: tasks.filter((t) => t.status === "done").length,
    overdue: tasks.filter(
      (t) => t.dueDate && new Date(t.dueDate) < now && t.status !== "done",
    ).length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
  };

  const items = [
    { label: "Total", value: stats.total, color: "#6b7280" },
    { label: "In Progress", value: stats.inProgress, color: "#f59e0b" },
    { label: "Done", value: stats.done, color: "#22c55e" },
    { label: "Overdue", value: stats.overdue, color: "#ef4444" },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-white px-4 py-2.5 shadow-sm"
        >
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-xs font-medium text-gray-500">
            {item.label}
          </span>
          <span className="text-sm font-bold text-gray-800">{item.value}</span>
        </div>
      ))}
    </div>
  );
}
