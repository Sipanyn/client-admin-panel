// src/pages/admin/tasks/components/TaskListView.tsx

import styles from "./admin-task-list-view.module.css";
import { clx } from "@/utlities/clx";
import { useTasksStore } from "@/stores/useTasksStore";
import type {
  Task,
  TaskStatus,
} from "@/components/types/types";
import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog";
import { useState } from "react";
import TaskDialog from "@/base/admin-task-dialog/admin-task-dialog";
import { PRIORITY_CONFIG, LABEL_CONFIG } from "@/constants/taskConstants";
type TaskListViewProps = {
  onTaskClick: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
};

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
  { value: "cancelled", label: "Cancelled" },
];





export default function AdminTaskListView({
  onTaskClick,
  onDeleteTask,
}: TaskListViewProps) {
  const tasks = useTasksStore((s) => s.tasks);
  const filters = useTasksStore((s) => s.filters);

  const openDeleteDialog = useTasksStore((s) => s.openDeleteDialog);
  const isDeleteDialogOpen = useTasksStore((s) => s.isDeleteDialogOpen);
  const taskToDelete = useTasksStore((s) => s.taskToDelete);
  const closeDeleteDialog = useTasksStore((s) => s.closeDeleteDialog);
  const deleteTask = useTasksStore((s) => s.deleteTask);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isPreviewDialogOpen, setPreviewDialogOpen] = useState(false);
  const filteredTasks = tasks.filter((task) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const title = task.title.toLowerCase();
      const description = task.description.toLowerCase();

      if (!title.includes(q) && !description.includes(q)) {
        return false;
      }
    }

    if (filters.status.length > 0 && !filters.status.includes(task.status)) {
      return false;
    }

    if (
      filters.priority.length > 0 &&
      !filters.priority.includes(task.priority)
    ) {
      return false;
    }

    if (filters.labels.length > 0) {
      const hasLabel = filters.labels.some((label) =>
        task.labels.includes(label),
      );
      if (!hasLabel) {
        return false;
      }
    }

    if (filters.assignee && task.assignee !== filters.assignee) {
      return false;
    }

    return true;
  });

  const getStatusLabel = (status: TaskStatus) =>
    STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;

  const handleDeleteClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    task: Task,
  ) => {
    e.stopPropagation();
    openDeleteDialog(task);
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;

    deleteTask(taskToDelete.id);
    onDeleteTask(taskToDelete.id);
    closeDeleteDialog();
  };

  const handlePreviewClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    task: Task,
  ) => {
    e.stopPropagation();
    setSelectedTask(task);
    setPreviewDialogOpen(true);
  };

  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white">
        <table className="w-full table-fixed">
          <thead className="shrink-0">
            <tr className="border-b border-gray-100 bg-gray-50/50 text-left">
              <th className="w-[40%] px-4 py-3 text-xs font-semibold text-gray-500">
                Title
              </th>
              <th className="w-[15%] px-4 py-3 text-xs font-semibold text-gray-500">
                Status
              </th>
              <th className="w-[15%] px-4 py-3 text-xs font-semibold text-gray-500">
                Priority
              </th>
              <th className="w-[20%] px-4 py-3 text-xs font-semibold text-gray-500">
                Labels
              </th>
              <th className="w-[15%] px-4 py-3 text-xs font-semibold text-gray-500">
                Assignee
              </th>
              <th className="w-[12%] px-4 py-3 text-xs font-semibold text-gray-500">
                Due Date
              </th>
              <th className="w-[96px] px-4 py-3 text-xs font-semibold text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
        </table>

        <div
          className={clx(
            "flex-1 overflow-x-hidden overflow-y-auto",
            styles.custom_scrollBar,
          )}
        >
          <table className="w-full table-fixed">
            <tbody>
              {filteredTasks.map((task) => {
                const priority = PRIORITY_CONFIG[task.priority];
                const hasMultipleAssignees =
                  Array.isArray(task.assignees) && task.assignees.length > 0;

                const isOverdue =
                  Boolean(task.dueDate) &&
                  new Date(task.dueDate as string) < new Date() &&
                  task.status !== "done";

                return (
                  <tr
                    key={task.id}
                    onClick={() => onTaskClick(task)}
                    className="cursor-pointer border-b border-gray-50 transition-colors hover:bg-gray-50/50"
                  >
                    <td className="w-[40%] px-4 py-3">
                      <p className="line-clamp-1 text-sm font-medium text-gray-800">
                        {task.title}
                      </p>
                    </td>

                    <td className="w-[15%] px-4 py-3">
                      <span className="text-xs text-gray-500">
                        {getStatusLabel(task.status)}
                      </span>
                    </td>

                    <td className="w-[15%] px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: priority.color }}
                        />
                        <span className="text-xs text-gray-500">
                          {priority.label}
                        </span>
                      </div>
                    </td>

                    <td className="w-[20%] px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {task.labels.map((label) => {
                          const config = LABEL_CONFIG[label];

                          return (
                            <span
                              key={label}
                              className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium"
                              style={{
                                color: config.color,
                                backgroundColor: config.bg,
                              }}
                            >
                              {config.label}
                            </span>
                          );
                        })}
                      </div>
                    </td>

                    <td className="w-[15%] px-4 py-3">
                      <div className="flex items-center gap-2">
                        {hasMultipleAssignees ? (
                          <div className="flex -space-x-1.5">
                            {task.assignees.slice(0, 4).map((assignee) => (
                              <span
                                key={assignee.name}
                                className="flex h-5.5 w-5.5 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white"
                                style={{
                                  backgroundColor: assignee.color || "#78716c",
                                }}
                                title={assignee.name}
                              >
                                {assignee.initials}
                              </span>
                            ))}

                            {task.assignees.length > 4 && (
                              <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full border-2 border-white bg-gray-300 text-[10px] font-semibold text-gray-600">
                                +{task.assignees.length - 4}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full bg-stone-500 text-[10px] font-semibold text-white">
                              {task.assigneeInitials ?? "?"}
                            </span>
                            <span className="text-xs text-gray-600">
                              {task.assignee || "Unassigned"}
                            </span>
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="w-[12%] px-4 py-3">
                      {task.dueDate ? (
                        <span
                          className={clx(
                            "text-xs font-medium",
                            isOverdue ? "text-red-500" : "text-gray-400",
                          )}
                        >
                          {new Date(task.dueDate).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      ) : null}
                    </td>

                    <td className="w-[96px] px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={(e) => handlePreviewClick(e, task)}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                          title="Preview & Edit"
                        >
                          <i className="bi bi-eye text-xs" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => handleDeleteClick(e, task)}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                        >
                          <i className="bi bi-trash3 text-xs" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredTasks.length === 0 && (
            <div className="flex items-center justify-center py-16">
              <p className="text-sm text-gray-400">No tasks found</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          if (!open) closeDeleteDialog();
        }}
        title={
          taskToDelete ? `Delete "${taskToDelete.title}"?` : "Delete Task?"
        }
        description="This action cannot be undone. The task will be permanently removed from the system."
        confirmText="Delete"
        cancelText="Cancel"
        variant="trash"
        onConfirm={handleConfirmDelete}
      />

      <TaskDialog
        open={isPreviewDialogOpen}
        onOpenChange={setPreviewDialogOpen}
        task={selectedTask}
      />
    </>
  );
}
