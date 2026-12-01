import { useState } from "react";

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function useCopyState(timeout = 1500) {
  const [copiedMap, setCopiedMap] = useState<Record<string, boolean>>({});

  const markCopied = (key: string) => {
    setCopiedMap((m) => ({ ...m, [key]: true }));
    setTimeout(() => {
      setCopiedMap((m) => ({ ...m, [key]: false }));
    }, timeout);
  };

  const copy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) markCopied(key);
    return ok;
  };

  return { copiedMap, copy, markCopied };
}
