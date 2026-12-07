"use client";

import { useState, useCallback } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  textToCopy: string;
  label?: string;
  displayText?: string;
  copiedText?: string;
  className?: string;
}

export default function CopyButton({
  textToCopy,
  label = "text",
  displayText = "Copy",
  copiedText = "Copied",
  className = "btn btn--secondary",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = textToCopy;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }, [textToCopy]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={className}
      aria-label={copied ? `${label} copied to clipboard` : `Copy ${label}`}
    >
      {copied ? (
        <Check
          size={15}
          strokeWidth={2}
          style={{ color: "var(--status-live)" }}
          aria-hidden="true"
        />
      ) : (
        <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
      )}
      <span>{copied ? copiedText : displayText}</span>
    </button>
  );
}
