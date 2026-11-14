import { useMemo, useState } from "react";


import { useTasksStore } from "@/stores/useTasksStore";
import type { SelectOption } from "@/base/custom-select/custom-select";
import FiltersBar, { type FilterField } from "@/base/filters-bar/filters-bar";
import AdminTasksHeader from "@/base/admin-tasks-header/admin-tasks-header";
import type {
  Task,
  TaskStatus,
  TaskPriority,
  TaskLabel,
} from "@/components/types/types";
import AdminTaskStats from "@/base/admin-task-stats/admin-task-stats";
import AdminTaskListView from "@/components/admin-dashboard/admin-task-list-view/admin-task-list-view";
import TaskDialog from "@/base/admin-task-dialog/admin-task-dialog";

const PRIORITY_OPTIONS: SelectOption<TaskPriority | "all">[] = [
  { value: "all", label: "All priorities" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];

const LABEL_OPTIONS: SelectOption<TaskLabel | "all">[] = [
  { value: "all", label: "All labels" },
  { value: "feature", label: "Feature" },
  { value: "bug", label: "Bug" },
  { value: "design", label: "Design" },
  { value: "documentation", label: "Documentation" },
  { value: "improvement", label: "Improvement" },
  { value: "urgent", label: "Urgent" },
];

export default function AdminDashboardTasks() {
  const deleteTask = useTasksStore((s) => s.deleteTask);
 

  const filters = useTasksStore((s) => s.filters);
  const setSearch = useTasksStore((s) => s.setSearch);
  const setStatusFilter = useTasksStore((s) => s.setStatusFilter);
  const setPriorityFilter = useTasksStore((s) => s.setPriorityFilter);
  const setLabelFilter = useTasksStore((s) => s.setLabelFilter);
  const clearFilters = useTasksStore((s) => s.clearFilters);

  const statuses = useTasksStore((s) => s.statuses);
 

  const [addDialogOpen, setAddDialogOpen] = useState(false);
 

  const statusOptions = useMemo<SelectOption<TaskStatus | "all">[]>(
    () => [
      { value: "all", label: "All statuses" },
      ...statuses.map((status) => ({
        value: status as TaskStatus,
        label: status,
      })),
    ],
    [statuses],
  );



  const filterFields = useMemo<FilterField[]>(
    () => [
      {
        key: "status",
        label: "Status",
        value: filters.status[0] ?? "all",
        options: statusOptions,
        onChange: (value: TaskStatus | "all") =>
          setStatusFilter(value === "all" ? [] : [value]),
        placeholder: "All statuses",
        className: "sm:min-w-36",
      },
      {
        key: "priority",
        label: "Priority",
        value: filters.priority[0] ?? "all",
        options: PRIORITY_OPTIONS,
        onChange: (value: TaskPriority | "all") =>
          setPriorityFilter(value === "all" ? [] : [value]),
        placeholder: "All priorities",
        className: "sm:min-w-36",
      },
      {
        key: "labels",
        label: "Labels",
        value: filters.labels[0] ?? "all",
        options: LABEL_OPTIONS,
        onChange: (value: TaskLabel | "all") =>
          setLabelFilter(value === "all" ? [] : [value]),
        placeholder: "All labels",
        className: "sm:min-w-36",
      },
    ],
    [
      filters.status,
      filters.priority,
      filters.labels,
      statusOptions,
      setStatusFilter,
      setPriorityFilter,
      setLabelFilter,
    ],
  );

  const handleTaskClick = (task: Task) => {
    console.log("Task clicked:", task);
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId);
  };

  // const handleAddStatus = (name: string) => {
  //   const added = addStatus(name);
  //   if (!added) {
  //     toast.error("This status already exists.");
  //     return;
  //   }
  //   toast.success(`Status "${name}" added.`);
  // };

  // const handleDeleteStatus = (name: string) => {
  //   const deleted = deleteStatus(name);
  //   if (!deleted) {
  //     toast.error(`Cannot delete "${name}". It may still be in use.`);
  //     return;
  //   }
  //   toast.success(`Status "${name}" removed.`);
  // };

  return (
    <section className="flex h-full min-h-0 flex-col gap-4">
      {/* Header */}
      <AdminTasksHeader
        searchTerm={filters.search}
        onSearchChange={setSearch}
        onAddTask={() => setAddDialogOpen(true)}
      />

      {/* Stats */}
      <AdminTaskStats />

      {/* Filters + Manage Statuses */}
      <FiltersBar filters={filterFields} onClear={clearFilters}></FiltersBar>

      <AdminTaskListView
        onTaskClick={handleTaskClick}
        onDeleteTask={handleDeleteTask}
      />

      {/* Add Task Dialog */}
      <TaskDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        task={null}
      />
    </section>
  );
}
