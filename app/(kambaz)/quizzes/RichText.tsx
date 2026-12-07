"use client";
import DOMPurify from "dompurify";

// Renders HTML written in the WYSIWYG editor, sanitized first
export default function RichText({ html, className = "" }: { html: string; className?: string }) {
  if (!html) return null;
  const clean = typeof window === "undefined" ? "" : DOMPurify.sanitize(html);
  return (
    <div
      className={`wd-rich-text ${className}`}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}
