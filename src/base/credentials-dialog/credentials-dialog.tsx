import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
  password: string;
};

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable: the value is still on screen to copy by hand
    }
  };

  return (
    <div>
      <p className="text-xs text-gray-500 dark:text-neutral-400">{label}</p>
      <div className="mt-1 flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 dark:bg-neutral-800">
        <code
          dir="ltr"
          className="min-w-0 flex-1 truncate text-sm text-gray-900 dark:text-neutral-100"
        >
          {value}
        </code>
        <button
          type="button"
          onClick={copy}
          className="cursor-pointer rounded-lg px-2 py-1 text-xs text-wood transition hover:bg-wood/10"
        >
          <i className={`bi ${copied ? "bi-check2" : "bi-clipboard"} me-1`} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

// Shows a new account's login details once, right after it is created.
export default function CredentialsDialog({
  open,
  onOpenChange,
  email,
  password,
}: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby="credentials-note"
          className="fixed left-1/2 top-1/2 z-101 w-[calc(100vw-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-xl outline-none dark:bg-neutral-900"
        >
          <Dialog.Title className="text-lg font-medium text-gray-900 dark:text-neutral-100">
            Account created
          </Dialog.Title>
          <p
            id="credentials-note"
            className="mt-1 text-sm text-gray-600 dark:text-neutral-400"
          >
            This password is shown only now. Send it to the manufacturer through
            a safe channel. They can't change it themselves yet.
          </p>

          <div className="mt-4 flex flex-col gap-3">
            <CopyRow label="Email" value={email} />
            <CopyRow label="Temporary password" value={password} />
          </div>

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="mt-6 min-h-11 w-full cursor-pointer rounded-xl bg-linear-to-r from-wood to-wood-dark text-sm font-medium text-white transition hover:opacity-90"
          >
            Done
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
