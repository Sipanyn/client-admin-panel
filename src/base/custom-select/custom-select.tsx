import { useEffect, useRef, useState } from "react";

import styles from "./custom-select.module.css";
import { clx } from "@/utlities/clx";

export interface SelectOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  className?: string;
  selectedClassName?: string;
  icon?: React.ReactNode;
}

interface CustomSelectProps<T extends string> {
  options: readonly SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;

  placeholder?: string;
  className?: string;
  dropdownClassName?: string;
  optionClassName?: string;

  scrollParentToBottomOnOpen?: boolean;

  /**
   * Optional custom trigger.
   * Useful when you don't want the default select button.
   */
  renderTrigger?: (props: {
    toggleDropdown: () => void;
    isOpen: boolean;
    selectedOption?: SelectOption<T>;
  }) => React.ReactNode;
}

export default function CustomSelect<T extends string>({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  className = "",
  dropdownClassName = "",
  optionClassName = "",
  scrollParentToBottomOnOpen = false,
  renderTrigger,
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  const handleToggleOpen = () => {
    setOpen((prevOpen) => {
      const nextOpen = !prevOpen;

      if (nextOpen && scrollParentToBottomOnOpen) {
        requestAnimationFrame(() => {
          // Optional scroll behavior
        });
      }

      return nextOpen;
    });
  };

  // Close when clicking outside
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
    <div ref={wrapperRef} className={clx("relative", className)}>
      {/* =========================
          TRIGGER
      ========================== */}

      {renderTrigger ? (
        renderTrigger({
          toggleDropdown: handleToggleOpen,
          isOpen: open,
          selectedOption,
        })
      ) : (
        <button
          type="button"
          onClick={handleToggleOpen}
          aria-expanded={open}
          aria-haspopup="listbox"
          className="flex w-full items-center justify-between gap-1.5 rounded-xl border border-gray-300 bg-white px-4 py-2 text-left outline-none transition dark:border-neutral-600 dark:bg-neutral-700"
        >
          <span className="block">
            {selectedOption ? (
              <span className="flex items-center gap-2 text-sm text-gray-700 dark:text-white">
                {selectedOption.icon}

                <span>{selectedOption.label}</span>
              </span>
            ) : (
              <span className="text-sm text-gray-400">{placeholder}</span>
            )}
          </span>

          <i
            className={clx(
              "bi bi-chevron-down text-sm text-gray-500 transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
      )}

      {/* =========================
          DROPDOWN
      ========================== */}

      {open && (
        <div
          role="listbox"
          className={clx(
            "absolute z-50 mt-2 w-full rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg dark:border-neutral-600 dark:bg-neutral-700",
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
              const isSelected = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={clx(
                    "flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left transition select-none",
                    isSelected
                      ? "bg-wood-light/20 font-medium text-wood-dark"
                      : "text-gray-700 hover:bg-wood-light/10 dark:text-stone-100 dark:hover:bg-neutral-600",
                    option.className,
                    optionClassName,
                  )}
                >
                  <span className="flex items-center gap-2 text-sm">
                    {option.icon}
                    {option.label}
                  </span>

                  {isSelected && (
                    <i className="bi bi-check2 text-sm text-wood-dark" />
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
