import React, { useState } from "react";
import { Copy, Check, Mail } from "lucide-react";
import { content } from "../content";

interface CopyEmailProps {
  variant?: "icon" | "link" | "button";
  className?: string;
}

export function CopyEmail({ variant = "link", className = "" }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(content.global.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  if (variant === "icon") {
    return (
      <button
        onClick={handleCopy}
        title={copied ? "Copied!" : `Copy email: ${content.global.email}`}
        className={`p-2 bg-secondary-foreground/10 rounded-full hover:bg-primary hover:text-white transition-colors relative ${className}`}
        data-testid="button-copy-email-icon"
        aria-label="Copy email address"
      >
        {copied ? <Check className="w-5 h-5 text-green-400" /> : <Mail className="w-5 h-5" />}
      </button>
    );
  }

  if (variant === "button") {
    return (
      <button
        onClick={handleCopy}
        className={`inline-flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 px-5 py-3 rounded-full font-medium text-sm transition-colors ${className}`}
        data-testid="button-copy-email-button"
      >
        {copied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
        {copied ? "Copied!" : "Email Shoba"}
      </button>
    );
  }

  return (
    <button
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 text-lg font-medium text-foreground hover:text-primary transition-colors group ${className}`}
      data-testid="button-copy-email-link"
    >
      <span>{content.global.email}</span>
      <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">
        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
      </span>
      {copied && (
        <span className="text-xs font-normal text-green-500">Copied!</span>
      )}
    </button>
  );
}
