import React from "react";
import CustomSelect, {
  type SelectOption,
} from "@/base/custom-select/custom-select";
import { useTranslation } from "react-i18next";

export interface FilterField {
  key: string;
  label: string;
  value: any;
  options: SelectOption<any>[];
  onChange: (value: any) => void;
  placeholder?: string;
  className?: string;
}

interface FiltersBarProps {
  filters?: FilterField[];
  onClear?: () => void;
  children?: React.ReactNode;
}

export default function FiltersBar({
  filters = [], // Prevents 'map of undefined' error
  onClear,
  children,
}: FiltersBarProps) {
  // Check if any filter is active (not "all" or empty)
  const hasActiveFilters = filters.some(
    (f) => f.value && f.value !== "" && f.value !== "all",
  );

  const { t } = useTranslation("admin");

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-end gap-3">
        {filters.map((filter) => (
          <div
            key={filter.key}
            className={`flex flex-col gap-1.5 ${filter.className || ""}`}
          >
            {/* 
              Since CustomSelect doesn't have a 'label' prop, 
              we render the label here in the FiltersBar.
            */}
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-1">
              {filter.label}
            </label>

            <CustomSelect
              scrollParentToBottomOnOpen
              options={filter.options}
              value={filter.value}
              onChange={filter.onChange}
              placeholder={filter.placeholder}
              className="min-w-40"
            />
          </div>
        ))}

        {onClear && hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="h-11 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 rounded-xl"
          >
            {t("clearFilters")}
          </button>
        )}
      </div>

      {/* Action buttons area (e.g., Manage Categories) */}
      <div className="flex items-center gap-2 self-end">{children}</div>
    </div>
  );
}
