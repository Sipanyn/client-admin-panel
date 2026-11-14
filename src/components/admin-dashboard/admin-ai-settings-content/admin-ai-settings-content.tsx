// import styles from './admin-ai-settings-content.module.css';

import Accordion, { type AccordionItem } from "@/base/accordion/accordion";
import AdminAiSettingsContentHeader from "@/base/admin-ai-settings-content-header/admin-ai-settings-content-header";
import { Bot, Eye, EyeOff, Feather, Sparkles, Stars } from "lucide-react";
import { useState } from "react";
type AIProviderId =
  | "deepseek"
  | "chatgpt"
  | "gemini"
  | "claude"
  | "plus-models";
const AdminAiSettingsContent = (): React.ReactElement => {
  const [openItem, setOpenItem] = useState<AIProviderId | null>("deepseek");
  const [showKey, setShowKey] = useState(false);
  const items: AccordionItem<AIProviderId>[] = [
    {
      id: "deepseek",
      title: "DeepSeek",
      subtitle: "Configure DeepSeek API key and workspace settings.",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Bot className="h-4 w-4 text-sky-500" />
        </div>
      ),

      content: (
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              API Key
            </label>
            <div className="relative w-full">
              <input
                type={showKey ? "text" : "password"}
                placeholder="Enter your DeepSeek API key"
                className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-4 pr-11 text-sm outline-none transition focus:border-gray-400 focus:shadow-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
              />
              <button
                type="button"
                tabIndex={-1} // Avoid interrupting tab navigation flow
                onClick={() => setShowKey((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-neutral-300"
                aria-label={showKey ? "Hide API key" : "Show API key"}
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4 stroke-[1.75]" />
                ) : (
                  <Eye className="h-4 w-4 stroke-[1.75]" />
                )}
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "chatgpt",
      title: "ChatGPT",
      subtitle: "Configure OpenAI settings and model credentials.",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <Sparkles className="h-4 w-4 text-emerald-500" />,
        </div>
      ),

      content: (
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              API Key
            </label>
            <div className="relative w-full">
              <input
                type={showKey ? "text" : "password"}
                placeholder="Enter your GPT API key"
                className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-4 pr-11 text-sm outline-none transition focus:border-gray-400 focus:shadow-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
              />
              <button
                type="button"
                tabIndex={-1} // Avoid interrupting tab navigation flow
                onClick={() => setShowKey((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-neutral-300"
                aria-label={showKey ? "Hide API key" : "Show API key"}
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4 stroke-[1.75]" />
                ) : (
                  <Eye className="h-4 w-4 stroke-[1.75]" />
                )}
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "gemini",
      title: "Gemini",
      subtitle: "Configure Google Gemini provider settings.",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          <Stars className="h-4 w-4 text-violet-500" />
        </div>
      ),

      content: (
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              API Key
            </label>
            <div className="relative w-full">
              <input
                type={showKey ? "text" : "password"}
                placeholder="Enter your Gemini API key"
                className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-4 pr-11 text-sm outline-none transition focus:border-gray-400 focus:shadow-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
              />
              <button
                type="button"
                tabIndex={-1} // Avoid interrupting tab navigation flow
                onClick={() => setShowKey((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-neutral-300"
                aria-label={showKey ? "Hide API key" : "Show API key"}
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4 stroke-[1.75]" />
                ) : (
                  <Eye className="h-4 w-4 stroke-[1.75]" />
                )}
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "claude",
      title: "Claude",
      subtitle: "Configure Anthropic Claude API settings.",
      icon: (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
          <Feather className="h-5 w-5" />
        </div>
      ),

      content: (
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              API Key
            </label>
            <div className="relative w-full">
              <input
                type={showKey ? "text" : "password"}
                placeholder="Enter your Claude API key"
                className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-4 pr-11 text-sm outline-none transition focus:border-gray-400 focus:shadow-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
              />
              <button
                type="button"
                tabIndex={-1} // Avoid interrupting tab navigation flow
                onClick={() => setShowKey((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-neutral-300"
                aria-label={showKey ? "Hide API key" : "Show API key"}
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4 stroke-[1.75]" />
                ) : (
                  <Eye className="h-4 w-4 stroke-[1.75]" />
                )}
              </button>
            </div>
          </div>
        </div>
      ),
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <AdminAiSettingsContentHeader />
      <Accordion
        items={items}
        openItem={openItem}
        onToggle={(id) => setOpenItem(openItem === id ? null : id)}
      />
    </div>
  );
};

export default AdminAiSettingsContent;
