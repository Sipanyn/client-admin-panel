interface AdminTasksHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onAddTask: () => void;
}

export default function AdminTasksHeader({
  searchTerm,
  onSearchChange,
  onAddTask,
}: AdminTasksHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-xl font-bold text-gray-800">Tasks</h1>
        <p className="mt-0.5 text-sm text-gray-500">
          Manage and track your team's tasks.
        </p>
      </div>

      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        <div className="relative w-full md:w-80">
          <label htmlFor="task-search" className="sr-only">
            Search tasks
          </label>
          <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            id="task-search"
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            className="w-full rounded-xl border border-gray-300 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-wood-dark"
          />
        </div>

        <button
          type="button"
          onClick={onAddTask}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-wood px-4 py-2 text-white transition hover:bg-wood-dark"
        >
          <i className="bi bi-plus-lg"></i>
          Add Task
        </button>
      </div>
    </div>
  );
}
