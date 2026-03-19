"use client";

import { useState, useRef, useCallback } from "react";

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  onContextMenu?: (e: React.MouseEvent) => void;
  isEditing?: boolean;
  onEditStart?: () => void;
  onEditEnd?: () => void;
}

export function EditableText({
  value,
  onChange,
  multiline = false,
  className = "",
  placeholder = "Click to edit",
  onContextMenu,
  isEditing: externalIsEditing,
  onEditStart,
  onEditEnd,
}: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(externalIsEditing ?? false);
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement>(null);
  
  // Ensure value is always a string
  const safeValue = String(value ?? "");

  const handleDoubleClick = () => {
    setIsEditing(true);
    onEditStart?.();
  };

  const handleBlur = () => {
    setIsEditing(false);
    onEditEnd?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsEditing(false);
      onEditEnd?.();
    }
    if (e.key === "Enter" && !multiline) {
      setIsEditing(false);
      onEditEnd?.();
    }
  };

  if (!isEditing) {
    return (
      <div
        onDoubleClick={handleDoubleClick}
        onContextMenu={onContextMenu}
        className={`cursor-pointer select-none transition hover:opacity-70 ${className}`}
        title="Double-click to edit, right-click for options"
      >
        {safeValue || <span className="opacity-40 italic">{placeholder}</span>}
      </div>
    );
  }

  if (multiline) {
    return (
      <textarea
        ref={inputRef as React.Ref<HTMLTextAreaElement>}
        value={safeValue}
        onChange={(e) => onChange(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        autoFocus
        className="w-full rounded-lg border-2 border-[#e52a30] bg-slate-800 p-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#e52a30]/50 resize-vertical min-h-[100px]"
      />
    );
  }

  return (
    <input
      ref={inputRef as React.Ref<HTMLInputElement>}
      type="text"
      value={safeValue}
      onChange={(e) => onChange(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      autoFocus
      className="w-full rounded-lg border-2 border-[#e52a30] bg-slate-800 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#e52a30]/50"
    />
  );
}
