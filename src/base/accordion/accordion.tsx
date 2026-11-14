// import styles from './accordion.module.css';

import type { ReactNode } from "react";
import { clx } from "@/utlities/clx";

export interface AccordionItem<T extends string = string> {
  id: T;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  badge?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

interface AccordionProps<T extends string = string> {
  items: AccordionItem<T>[];
  openItem: T | null;
  onToggle: (id: T) => void;
  className?: string;
  itemClassName?: string;
  headerClassName?: string;
  contentClassName?: string;
}

export default function Accordion<T extends string = string>({
  items,
  openItem,
  onToggle,
  className = "",
  itemClassName = "",
  headerClassName = "",
  contentClassName = "",
}: AccordionProps<T>) {
  return (
    <div className={clx("flex flex-col gap-4", className)}>
      {items.map((item) => {
        const isOpen = openItem === item.id;
        const isDisabled = item.disabled;

        return (
          <div
            key={item.id}
            className={clx(
              "rounded-2xl border bg-white transition-all duration-300 ease-in-out",
              isOpen
                ? "border-gray-300 shadow-md"
                : "border-gray-200 hover:border-gray-300",
              isDisabled && "opacity-60",
              itemClassName,
            )}
          >
            <button
              type="button"
              disabled={isDisabled}
              onClick={() => onToggle(item.id)}
              className={clx(
                "flex w-full items-center justify-between gap-4 px-4 py-4 text-left cursor-pointer ",
                headerClassName,
              )}
            >
              <div className="flex min-w-0 items-center gap-4 ">
                <div className="shrink-0">{item.icon}</div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3 ">
                    <h4
                      className={`text-lg font-semibold text-gray-900 dark:text-white transition-all ${isOpen ? "text-wood-dark dark:text-wood-dark" : "text-gray-700 dark:text-gray-300"}`}
                    >
                      {item.title}
                    </h4>
                    {item.badge}
                  </div>

                  {item.subtitle && (
                    <p className="mt-1 text-sm text-gray-500">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <i
                className={clx(
                  "bi bi-chevron-down shrink-0 text-lg text-gray-500 transition-transform duration-300 ease-in-out",
                  isOpen && "text-wood-dark rotate-180",
                )}
              />
            </button>

            {/* Smooth height transition wrapper */}
            <div
              className={clx(
                "grid transition-[grid-template-rows] duration-300 ease-in-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div
                  className={clx(
                    "border-t border-gray-100 px-4 py-4 transition-opacity duration-300 ease-in-out",
                    isOpen ? "opacity-100" : "opacity-0",
                    contentClassName,
                  )}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
