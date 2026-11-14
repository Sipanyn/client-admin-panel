import styles from "./multi-select.module.css";

// src/base/multi-select/multi-select.tsx

import { useEffect, useRef, useState } from "react";
import { clx } from "@/utlities/clx";

export interface MultiSelectOption<T extends string = string> {
  value: T;
  label: string;
  className?: string;
  selectedClassName?: string;
  color?: string; // For avatar colors
}

interface MultiSelectProps<T extends string> {
  options: readonly MultiSelectOption<T>[] | MultiSelectOption<T>[];
  value: T[]; // Array of selected values
  onChange: (values: T[]) => void;
  placeholder?: string;
  className?: string;
  dropdownClassName?: string;
  optionClassName?: string;
}

export default function MultiSelect<T extends string>({
  options,
  value,
  onChange,
  placeholder = "Select options",
  className = "",
  dropdownClassName = "",
  optionClassName = "",
}: MultiSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedOptions = options.filter((option) =>
    value.includes(option.value),
  );

  const handleToggleOpen = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleSelectOption = (optionValue: T) => {
    const isSelected = value.includes(optionValue);
    const newValues = isSelected
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];

    onChange(newValues);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={clx("relative w-full", className)} ref={wrapperRef}>
      <button
        type="button"
        onClick={handleToggleOpen}
        className="flex w-full items-center justify-between rounded-xl border border-gray-300 bg-white px-4 py-2 text-left outline-none transition focus:border-wood min-h-[42px]"
      >
        <div className="flex flex-wrap gap-1.5">
          {selectedOptions.length > 0 ? (
            selectedOptions.map((option) => (
              <span
                key={option.value}
                className={clx(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                  option.selectedClassName || "bg-wood-light/20 text-wood-dark",
                )}
                style={
                  option.color
                    ? {
                        backgroundColor: `${option.color}20`,
                        color: option.color,
                      }
                    : undefined
                }
              >
                {option.color && (
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: option.color }}
                  />
                )}
                {option.label}
              </span>
            ))
          ) : (
            <span className="text-sm text-gray-400">{placeholder}</span>
          )}
        </div>

        <i
          className={clx(
            "bi bi-chevron-down text-sm text-gray-500 transition-transform",
            open && "rotate-180",
          )}
        ></i>
      </button>

      {open && (
        <div
          className={clx(
            "absolute z-50 mt-2 w-full rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg",
            dropdownClassName,
          )}
        >
          <div
            className={clx(
              "flex max-h-52 w-full flex-col gap-1 overflow-y-auto pr-1.5",
              styles.custom_scrollBar,
            )}
          >
            {options.map((option) => {
              const isSelected = value.includes(option.value);

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelectOption(option.value)}
                  className={clx(
                    "flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left transition select-none",
                    isSelected
                      ? "bg-wood-light/20 font-medium text-wood-dark"
                      : "text-gray-700 hover:bg-wood-light/10",
                    optionClassName,
                  )}
                >
                  <div className="flex items-center gap-2">
                    {option.color && (
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: option.color }}
                      />
                    )}
                    <span className="text-sm">{option.label}</span>
                  </div>

                  {isSelected && (
                    <i className="bi bi-check2 text-sm text-wood-dark"></i>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
