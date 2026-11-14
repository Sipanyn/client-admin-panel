import { useState } from "react";
import { Bot, Sparkles, Stars, Feather } from "lucide-react";
import CustomSelect, {
  type SelectOption,
} from "@/base/custom-select/custom-select";

type AIProvider = "deepseek" | "gpt" | "gemini" | "claude";

const aiProviderOptions: SelectOption<AIProvider>[] = [
  {
    value: "deepseek",
    label: "DeepSeek",
    icon: <Bot className="h-4 w-4 text-sky-500" />,
  },
  {
    value: "gpt",
    label: "GPT",
    icon: <Sparkles className="h-4 w-4 text-emerald-500" />,
  },
  {
    value: "gemini",
    label: "Gemini",
    icon: <Stars className="h-4 w-4 text-violet-500" />,
  },
  {
    value: "claude",
    label: "Claude",
    icon: <Feather className="h-4 w-4 text-amber-500" />,
  },
];

const AdminAiSettingsContentHeader = (): React.ReactElement => {
  const [provider, setProvider] = useState<AIProvider>("deepseek");

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col">
        <h3 className="text-2xl font-semibold text-gray-900">
          Default Provider
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Select the default AI provider for your workspace.
        </p>
      </div>

      <div className="w-full sm:min-w-40 sm:w-auto">
        <CustomSelect<AIProvider>
          options={aiProviderOptions}
          value={provider}
          onChange={setProvider}
          placeholder="Select AI provider"
        />
      </div>
    </div>
  );
};

export default AdminAiSettingsContentHeader;
