
import { create } from "zustand";
import type {
  Task,
  TaskStatus,
  TaskPriority,
  TaskLabel,
} from "@/components/types/types";

interface TaskFilters {
  search: string;
  status: TaskStatus[];
  priority: TaskPriority[];
  labels: TaskLabel[];
  assignee: string;
}

export type StatusResult =
  | { success: true }
  | {
      success: false;
      reason: "EMPTY" | "DUPLICATE" | "IN_USE" | "NOT_FOUND";
    };

interface TasksStore {
  tasks: Task[];

  viewMode: "kanban" | "list";
  setViewMode: (mode: "kanban" | "list") => void;

  statuses: string[];

  filters: TaskFilters;
  selectedTask: Task | null;
  isPreviewOpen: boolean;
  isDeleteDialogOpen: boolean;
  taskToDelete: Task | null;

  // Filters
  setSearch: (search: string) => void;
  setStatusFilter: (status: TaskStatus[]) => void;
  setPriorityFilter: (priority: TaskPriority[]) => void;
  setLabelFilter: (labels: TaskLabel[]) => void;

  toggleStatusFilter: (status: TaskStatus) => void;
  togglePriorityFilter: (priority: TaskPriority) => void;
  toggleLabelFilter: (label: TaskLabel) => void;

  setAssigneeFilter: (assignee: string) => void;
  clearFilters: () => void;

  // Preview Dialog
  openPreview: (task: Task) => void;
  closePreview: () => void;

  // Delete Dialog
  openDeleteDialog: (task: Task) => void;
  closeDeleteDialog: () => void;

  // Status Management
  addStatus: (status: string) => StatusResult;
  deleteStatus: (status: string) => StatusResult;

  // Task CRUD
  addTask: (
    task: Omit<Task, "id" | "createdAt" | "updatedAt">,
  ) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, newStatus: TaskStatus) => void;

  // Derived
  getFilteredTasks: () => Task[];
  getTasksByStatus: (status: TaskStatus) => Task[];
  getStats: () => {
    total: number;
    completed: number;
    overdue: number;
    inProgress: number;
  };
}

const MOCK_TASKS: Task[] = [
  {
    id: "task-1",
    title: "Implement user authentication flow",
    description:
      "Set up JWT-based auth with refresh tokens and role-based access control.",
    status: "in-progress",
    priority: "high",
    labels: ["feature"],
    assignee: "Sipan Younan",
    assigneeInitials: "SY",
    dueDate: "2026-08-20T00:00:00.000Z",
    createdAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-10T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-2",
    title: "Fix payment gateway timeout",
    description:
      "Investigate and resolve timeout issues with the Stripe integration on slow connections.",
    status: "todo",
    priority: "urgent",
    labels: ["bug", "urgent"],
    assignee: "Sipan Younan",
    assigneeInitials: "SY",
    dueDate: "2026-08-15T00:00:00.000Z",
    createdAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-08-09T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-3",
    title: "Design new dashboard widgets",
    description:
      "Create wireframes and high-fidelity mockups for the analytics dashboard widgets.",
    status: "backlog",
    priority: "medium",
    labels: ["design"],
    assignee: "Ava Mitchell",
    assigneeInitials: "AM",
    dueDate: "2026-09-01T00:00:00.000Z",
    createdAt: "2026-08-05T00:00:00.000Z",
    updatedAt: "2026-08-05T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-4",
    title: "Update API documentation",
    description:
      "Document all new endpoints for the v2 API including request/response examples.",
    status: "backlog",
    priority: "low",
    labels: ["documentation"],
    assignee: "Sipan Younan",
    assigneeInitials: "SY",
    dueDate: "2026-08-25T00:00:00.000Z",
    createdAt: "2026-08-03T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-5",
    title: "Optimize image loading on product pages",
    description:
      "Implement lazy loading and WebP format for product images to improve LCP scores.",
    status: "todo",
    priority: "medium",
    labels: ["improvement"],
    assignee: "Ava Mitchell",
    assigneeInitials: "AM",
    dueDate: "2026-08-18T00:00:00.000Z",
    createdAt: "2026-08-06T00:00:00.000Z",
    updatedAt: "2026-08-06T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-6",
    title: "Add dark mode support",
    description:
      "Implement system-wide dark mode with CSS variables and a toggle in settings.",
    status: "done",
    priority: "medium",
    labels: ["feature"],
    assignee: "Sipan Younan",
    assigneeInitials: "SY",
    dueDate: "2026-08-10T00:00:00.000Z",
    createdAt: "2026-07-20T00:00:00.000Z",
    updatedAt: "2026-08-09T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-7",
    title: "Refactor admin sidebar state",
    description:
      "Move sidebar state to Zustand and derive active item from route instead of local state.",
    status: "done",
    priority: "low",
    labels: ["improvement"],
    assignee: "Sipan Younan",
    assigneeInitials: "SY",
    dueDate: "2026-08-08T00:00:00.000Z",
    createdAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-08-08T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-8",
    title: "Set up CI/CD pipeline",
    description:
      "Configure GitHub Actions for automated testing, linting, and deployment to staging.",
    status: "in-progress",
    priority: "high",
    labels: ["feature"],
    assignee: "Ava Mitchell",
    assigneeInitials: "AM",
    dueDate: "2026-08-22T00:00:00.000Z",
    createdAt: "2026-08-04T00:00:00.000Z",
    updatedAt: "2026-08-11T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-9",
    title: "Fix mobile navigation overlap",
    description:
      "The bottom nav overlaps with content on iOS Safari when the keyboard is open.",
    status: "cancelled",
    priority: "low",
    labels: ["bug"],
    assignee: "Sipan Younan",
    assigneeInitials: "SY",
    dueDate: "2026-08-05T00:00:00.000Z",
    createdAt: "2026-07-28T00:00:00.000Z",
    updatedAt: "2026-08-04T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-10",
    title: "Add export to CSV feature",
    description:
      "Allow users to export table data as CSV files from the orders and users pages.",
    status: "todo",
    priority: "medium",
    labels: ["feature", "improvement"],
    assignee: "Ava Mitchell",
    assigneeInitials: "AM",
    dueDate: "2026-08-28T00:00:00.000Z",
    createdAt: "2026-08-09T00:00:00.000Z",
    updatedAt: "2026-08-09T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-11",
    title: "Performance audit for admin dashboard",
    description:
      "Run Lighthouse audit and address any performance bottlenecks in the admin panel.",
    status: "backlog",
    priority: "low",
    labels: ["improvement"],
    assignee: "Sipan Younan",
    assigneeInitials: "SY",
    dueDate: "2026-09-05T00:00:00.000Z",
    createdAt: "2026-08-10T00:00:00.000Z",
    updatedAt: "2026-08-10T00:00:00.000Z",
    assignees: [],
  },
  {
    id: "task-12",
    title: "Integrate email notification service",
    description:
      "Connect SendGrid for transactional emails: order confirmations, password resets, etc.",
    status: "backlog",
    priority: "high",
    labels: ["feature"],
    assignee: "Ava Mitchell",
    assigneeInitials: "AM",
    dueDate: "2026-08-30T00:00:00.000Z",
    createdAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-08-07T00:00:00.000Z",
    assignees: [],
  },
];

const INITIAL_FILTERS: TaskFilters = {
  search: "",
  status: [],
  priority: [],
  labels: [],
  assignee: "",
};

const DEFAULT_STATUSES: string[] = [
  "backlog",
  "todo",
  "in-progress",
  "done",
  "cancelled",
];

export const useTasksStore = create<TasksStore>((set, get) => ({
  tasks: MOCK_TASKS,

  viewMode: "kanban",
  setViewMode: (mode) => set({ viewMode: mode }),

  statuses: [...DEFAULT_STATUSES],

  filters: { ...INITIAL_FILTERS },
  selectedTask: null,
  isPreviewOpen: false,
  isDeleteDialogOpen: false,
  taskToDelete: null,

  // ── Status Management ──

  addStatus: (status) => {
    const normalizedStatus = status.trim();

    if (!normalizedStatus) {
      return { success: false, reason: "EMPTY" };
    }

    const exists = get().statuses.some(
      (item) => item.toLowerCase() === normalizedStatus.toLowerCase(),
    );

    if (exists) {
      return { success: false, reason: "DUPLICATE" };
    }

    set((state) => ({
      statuses: [...state.statuses, normalizedStatus],
    }));

    return { success: true };
  },

  deleteStatus: (status) => {
    const normalizedStatus = status.trim();

    if (!normalizedStatus) {
      return { success: false, reason: "EMPTY" };
    }

    const exists = get().statuses.some(
      (item) => item === normalizedStatus,
    );

    if (!exists) {
      return { success: false, reason: "NOT_FOUND" };
    }

    const isInUse = get().tasks.some(
      (task) => task.status === normalizedStatus,
    );

    if (isInUse) {
      return { success: false, reason: "IN_USE" };
    }

    set((state) => ({
      statuses: state.statuses.filter(
        (item) => item !== normalizedStatus,
      ),
      filters: {
        ...state.filters,
        status: state.filters.status.filter(
          (item) => item !== normalizedStatus,
        ),
      },
    }));

    return { success: true };
  },

  // ── Filters ──

  setSearch: (search) =>
    set((state) => ({
      filters: {
        ...state.filters,
        search,
      },
    })),

  setStatusFilter: (status) =>
    set((state) => ({
      filters: {
        ...state.filters,
        status,
      },
    })),

  setPriorityFilter: (priority) =>
    set((state) => ({
      filters: {
        ...state.filters,
        priority,
      },
    })),

  setLabelFilter: (labels) =>
    set((state) => ({
      filters: {
        ...state.filters,
        labels,
      },
    })),

  toggleStatusFilter: (status) =>
    set((state) => {
      const exists = state.filters.status.includes(status);

      return {
        filters: {
          ...state.filters,
          status: exists
            ? state.filters.status.filter((item) => item !== status)
            : [...state.filters.status, status],
        },
      };
    }),

  togglePriorityFilter: (priority) =>
    set((state) => {
      const exists = state.filters.priority.includes(priority);

      return {
        filters: {
          ...state.filters,
          priority: exists
            ? state.filters.priority.filter((item) => item !== priority)
            : [...state.filters.priority, priority],
        },
      };
    }),

  toggleLabelFilter: (label) =>
    set((state) => {
      const exists = state.filters.labels.includes(label);

      return {
        filters: {
          ...state.filters,
          labels: exists
            ? state.filters.labels.filter((item) => item !== label)
            : [...state.filters.labels, label],
        },
      };
    }),

  setAssigneeFilter: (assignee) =>
    set((state) => ({
      filters: {
        ...state.filters,
        assignee,
      },
    })),

  clearFilters: () =>
    set({
      filters: { ...INITIAL_FILTERS },
    }),

  // ── Preview Dialog ──

  openPreview: (task) =>
    set({
      selectedTask: task,
      isPreviewOpen: true,
    }),

  closePreview: () =>
    set({
      isPreviewOpen: false,
      selectedTask: null,
    }),

  // ── Delete Dialog ──

  openDeleteDialog: (task) =>
    set({
      taskToDelete: task,
      isDeleteDialogOpen: true,
    }),

  closeDeleteDialog: () =>
    set({
      isDeleteDialogOpen: false,
      taskToDelete: null,
    }),

  // ── Task CRUD ──

  addTask: (taskData) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          ...taskData,
          id: `task-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    })),

  updateTask: (id, updates) => {
    const updatedAt = new Date().toISOString();

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id
          ? { ...task, ...updates, updatedAt }
          : task,
      ),

      selectedTask:
        state.selectedTask?.id === id
          ? {
              ...state.selectedTask,
              ...updates,
              updatedAt,
            }
          : state.selectedTask,

      taskToDelete:
        state.taskToDelete?.id === id
          ? {
              ...state.taskToDelete,
              ...updates,
              updatedAt,
            }
          : state.taskToDelete,
    }));
  },

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),

      selectedTask:
        state.selectedTask?.id === id
          ? null
          : state.selectedTask,

      taskToDelete:
        state.taskToDelete?.id === id
          ? null
          : state.taskToDelete,

      isPreviewOpen:
        state.selectedTask?.id === id
          ? false
          : state.isPreviewOpen,

      isDeleteDialogOpen:
        state.taskToDelete?.id === id
          ? false
          : state.isDeleteDialogOpen,
    })),

  moveTask: (taskId, newStatus) =>
    set((state) => {
      const updatedAt = new Date().toISOString();

      return {
        tasks: state.tasks.map((task) =>
          task.id === taskId
            ? { ...task, status: newStatus, updatedAt }
            : task,
        ),

        selectedTask:
          state.selectedTask?.id === taskId
            ? {
                ...state.selectedTask,
                status: newStatus,
                updatedAt,
              }
            : state.selectedTask,
      };
    }),

  // ── Derived ──

  getFilteredTasks: () => {
    const { tasks, filters } = get();

    return tasks.filter((task) => {
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const description = (task.description ?? "").toLowerCase();

        if (
          !task.title.toLowerCase().includes(query) &&
          !description.includes(query)
        ) {
          return false;
        }
      }

      if (
        filters.status.length > 0 &&
        !filters.status.includes(task.status)
      ) {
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

        if (!hasLabel) return false;
      }

      if (filters.assignee && task.assignee !== filters.assignee) {
        return false;
      }

      return true;
    });
  },

  getTasksByStatus: (status) =>
    get()
      .getFilteredTasks()
      .filter((task) => task.status === status),

  getStats: () => {
    const tasks = get().getFilteredTasks();
    const now = new Date();

    return {
      total: tasks.length,

      completed: tasks.filter(
        (task) => task.status === "done",
      ).length,

      overdue: tasks.filter(
        (task) =>
          Boolean(task.dueDate) &&
          new Date(task.dueDate!) < now &&
          task.status !== "done",
      ).length,

      inProgress: tasks.filter(
        (task) => task.status === "in-progress",
      ).length,
    };
  },
}));
