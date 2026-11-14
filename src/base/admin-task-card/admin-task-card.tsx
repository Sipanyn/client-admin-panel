// import styles from './admin-task-card.module.css';

// src/pages/admin/tasks/components/TaskCard.tsx

import { clx } from "@/utlities/clx";
import { PRIORITY_CONFIG, LABEL_CONFIG } from "@/constants/taskConstants";
import type { Task } from "@/components/types/types";

type TaskCardProps = {
  task: Task;
  isDragging?: boolean;
  onDragStart?: (e: React.DragEvent, taskId: string) => void;
  onClick?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
};

export default function AdminTaskCard({
  task,
  isDragging = false,
  onDragStart,
  onClick,
  onDelete,
}: TaskCardProps) {
  const priority = PRIORITY_CONFIG[task.priority];
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== "done";

  const handleDragStart = (e: React.DragEvent) => {
    onDragStart?.(e, task.id);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => onClick?.(task)}
      className={clx(
        "group relative flex cursor-grab flex-col gap-2.5 rounded-xl border border-gray-100 bg-white p-3.5 shadow-sm transition-all duration-200 active:cursor-grabbing",
        "hover:shadow-md hover:border-gray-200",
        isDragging && "opacity-50 rotate-1 scale-95",
      )}
    >
      {/* Labels row */}
      {task.labels.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {task.labels.map((label) => {
            const config = LABEL_CONFIG[label];
            return (
              <span
                key={label}
                className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium"
                style={{ color: config.color, backgroundColor: config.bg }}
              >
                {config.label}
              </span>
            );
          })}
        </div>
      )}

      {/* Title */}
      <p className="text-sm font-medium leading-snug text-gray-800 line-clamp-2">
        {task.title}
      </p>

      {/* Bottom row: priority, assignee, due date */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {/* Priority dot + label */}
          <div className="flex items-center gap-1">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: priority.color }}
            />
            <span className="text-[11px] text-gray-500">{priority.label}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Assignee avatar */}
          <span
            className="flex h-5.5 w-5.5 items-center justify-center rounded-full text-[10px] font-semibold text-white"
            style={{ backgroundColor: "#78716c" }}
            title={task.assignee}
          >
            {task.assigneeInitials}
          </span>

          {/* Due date */}
          {task.dueDate && (
            <span
              className={clx(
                "text-[11px] font-medium",
                isOverdue ? "text-red-500" : "text-gray-400",
              )}
            >
              {new Date(task.dueDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          )}
        </div>
      </div>

      {/* Delete button (appears on hover) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDelete?.(task.id);
        }}
        className="absolute -right-1.5 -top-1.5 hidden h-5 w-5 items-center justify-center rounded-full bg-red-100 text-red-500 hover:bg-red-200 group-hover:flex"
        title="Delete task"
      >
        <i className="bi bi-x text-xs" />
      </button>
    </div>
  );
}
