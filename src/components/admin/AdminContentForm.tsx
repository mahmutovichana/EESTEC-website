"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/types/site";
import { defaultContent } from "@/content/default-content";
import { EditableText } from "./EditableText";

const clone = <T,>(value: T): T => structuredClone(value);

interface ContextMenuState {
  x: number;
  y: number;
  path: (string | number)[];
  type: "text" | "section" | "item";
  label?: string;
}

interface ClipboardItem {
  data: any;
  type: string;
  label?: string;
}

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "copy";
  icon: string;
}

export default function AdminContentForm() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [clipboard, setClipboard] = useState<ClipboardItem | null>(null);
  const [history, setHistory] = useState<SiteContent[]>([defaultContent]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showInfo, setShowInfo] = useState(false);
  const [previewPath, setPreviewPath] = useState<string | null>(null);
  const contextMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await fetch("/api/admin/content");
        if (response.ok) {
          const data = await response.json();
          setContent(data);
          setHistory([data]);
          setHistoryIndex(0);
        }
      } catch (err) {
        addToast("Error fetching content", "error", "❌");
      }
    };
    fetchContent();
  }, []);

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const addToast = useCallback((message: string, type: "success" | "error" | "info" | "copy" = "info", icon: string = "ℹ️") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type, icon }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const setValue = useCallback((path: (string | number)[], value: any) => {
    setContent((prev) => {
      const next = clone(prev);
      let cursor: any = next;
      for (let i = 0; i < path.length - 1; i++) {
        cursor = cursor[path[i]];
      }
      cursor[path[path.length - 1]] = value;
      
      // Add to history for undo
      setHistory((prev) => [...prev.slice(0, historyIndex + 1), next]);
      setHistoryIndex((prev) => prev + 1);
      
      return next;
    });
  }, [historyIndex]);

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setContent(history[newIndex]);
      addToast("Undo", "info", "↩️");
    }
  }, [historyIndex, history]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setContent(history[newIndex]);
      addToast("Redo", "info", "↪️");
    }
  }, [historyIndex, history]);

  const getPathLabel = (path: (string | number)[]): string => {
    return path.join(" > ");
  };

  const showContextMenu = useCallback((e: React.MouseEvent, path: (string | number)[], type: "text" | "section" | "item" = "text") => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, path, type, label: getPathLabel(path) });
  }, []);

  const handleCopy = useCallback(() => {
    if (contextMenu) {
      let cursor: any = content;
      for (const key of contextMenu.path) {
        cursor = cursor[key];
      }
      setClipboard({ data: clone(cursor), type: contextMenu.type, label: contextMenu.label });
      setContextMenu(null);
      addToast(`Copied: ${contextMenu.label}`, "copy", "📋");
    }
  }, [contextMenu, content]);

  const handlePaste = useCallback(() => {
    if (clipboard && contextMenu) {
      setValue(contextMenu.path, clone(clipboard.data));
      setContextMenu(null);
      addToast(`Pasted: ${clipboard.label}`, "success", "📌");
    }
  }, [clipboard, contextMenu, setValue]);

  const handleDelete = useCallback(() => {
    if (contextMenu && contextMenu.type === "item") {
      setContent((prev) => {
        const next = clone(prev);
        const path = [...contextMenu.path];
        const index = path.pop() as number;
        let cursor: any = next;
        for (const key of path) {
          cursor = cursor[key];
        }
        if (Array.isArray(cursor)) {
          cursor.splice(index, 1);
        }
        
        // Add to history
        setHistory((prev) => [...prev.slice(0, historyIndex + 1), next]);
        setHistoryIndex((prev) => prev + 1);
        
        return next;
      });
      addToast(`Deleted item`, "success", "🗑️");
    }
    setContextMenu(null);
  }, [contextMenu, historyIndex]);

  const handleDuplicate = useCallback(() => {
    if (clipboard && contextMenu && contextMenu.type === "item") {
      const path = [...contextMenu.path];
      const index = path.pop() as number;
      setContent((prev) => {
        const next = clone(prev);
        let cursor: any = next;
        for (const key of path) {
          cursor = cursor[key];
        }
        const duplicated = { ...clone(clipboard.data), id: Date.now().toString() };
        cursor.splice(index + 1, 0, duplicated);
        
        // Add to history
        setHistory((prev) => [...prev.slice(0, historyIndex + 1), next]);
        setHistoryIndex((prev) => prev + 1);
        
        return next;
      });
      addToast(`Duplicated item`, "success", "👥");
    }
    setContextMenu(null);
  }, [clipboard, contextMenu, historyIndex]);

  const handleSave = async () => {
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (response.ok) {
        addToast("All changes saved to database!", "success", "✅");
      } else {
        addToast("Error saving changes", "error", "❌");
      }
    } catch (err) {
      addToast("Error saving changes", "error", "❌");
    }
  };

  return (
    <div className="relative">
      {/* Toast Notifications - Top Right */}
      <div className="fixed top-6 right-6 z-50 space-y-2 max-w-sm">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl animate-in fade-in slide-in-from-top-4 border ${
              toast.type === "success"
                ? "bg-green-900/95 text-green-100 border-green-700"
                : toast.type === "error"
                ? "bg-red-900/95 text-red-100 border-red-700"
                : toast.type === "copy"
                ? "bg-blue-900/95 text-blue-100 border-blue-700"
                : "bg-slate-800 text-slate-100 border-slate-700"
            }`}
          >
            <span className="text-lg flex-shrink-0">{toast.icon}</span>
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="fixed bottom-6 right-6 z-40 flex gap-3">
        <button
          onClick={handleUndo}
          disabled={historyIndex === 0}
          className="rounded-full bg-slate-700 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
          title="Undo (Ctrl+Z)"
        >
          ↩️ Undo
        </button>
        <button
          onClick={handleRedo}
          disabled={historyIndex === history.length - 1}
          className="rounded-full bg-slate-700 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
          title="Redo (Ctrl+Y)"
        >
          ↪️ Redo
        </button>
        <button
          onClick={handleSave}
          className="rounded-full bg-[#e52a30] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#e52a30]/30 hover:bg-[#cf2429] transition"
          title="Save all changes to database"
        >
          💾 Save
        </button>
      </div>

      {/* Context Menu - Smart Positioning */}
      {contextMenu && (
        <div
          ref={contextMenuRef}
          className="fixed z-50 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl p-2 min-w-48"
          style={{
            top: `${Math.min(contextMenu.y, window.innerHeight - 250)}px`,
            left: `${Math.min(contextMenu.x, window.innerWidth - 280)}px`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-3 py-2 text-xs text-slate-400 font-medium mb-2 border-b border-slate-700 truncate">
            📍 {contextMenu.label}
          </div>
          <button
            onClick={handleCopy}
            className="w-full text-left px-3 py-2 text-sm text-slate-200 hover:bg-slate-700 rounded transition flex items-center gap-2"
          >
            📋 Copy
          </button>
          {clipboard && (
            <button
              onClick={handlePaste}
              className="w-full text-left px-3 py-2 text-sm text-blue-300 hover:bg-slate-700 rounded transition flex items-center gap-2"
              title={`Paste: ${clipboard.label}`}
            >
              <span>📌 Paste</span>
              <span className="ml-auto text-xs whitespace-nowrap truncate">({clipboard.label})</span>
            </button>
          )}
          <div className="border-t border-slate-700 my-1" />
          {contextMenu.type === "item" && (
            <>
              <button
                onClick={handleDuplicate}
                disabled={!clipboard}
                className="w-full text-left px-3 py-2 text-sm text-slate-200 hover:bg-slate-700 rounded transition disabled:opacity-50 flex items-center gap-2"
              >
                👥 Duplicate
              </button>
              <button
                onClick={handleDelete}
                className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-red-900/30 rounded transition flex items-center gap-2"
              >
                🗑️ Delete
              </button>
            </>
          )}
        </div>
      )}

      {/* Info Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-80 bg-slate-900 border-r border-slate-800 z-40 transform transition-transform ${
          showInfo ? "translate-x-0" : "-translate-x-full"
        } overflow-y-auto`}
      >
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">📚 Help Guide</h2>
            <button
              onClick={() => setShowInfo(false)}
              className="text-slate-400 hover:text-white text-2xl"
            >
              ✕
            </button>
          </div>

          <div className="bg-gradient-to-r from-[#e52a30]/20 to-transparent rounded-lg p-4 border border-[#e52a30]/30">
            <h3 className="font-semibold text-[#ff6b6b] mb-2">🏢 Content Manager</h3>
            <p className="text-sm text-slate-300">This is the admin panel for EESTEC LC Sarajevo. You can edit all website content here: news, events, team members, and more. All changes are saved locally first, then synced to the database when you click Save.</p>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-800 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-[#e52a30]">🖱️ Edit Content</h3>
              <p className="text-sm text-slate-300">Double-click any text to edit it. Press Enter to save or Escape to cancel.</p>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-[#e52a30]">👉 Right-Click Menu</h3>
              <p className="text-sm text-slate-300">Right-click on any item or section to copy, paste, duplicate or delete it.</p>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-[#e52a30]">📋 Copy & Paste</h3>
              <p className="text-sm text-slate-300">Copy an item, then right-click another location and paste it. Great for duplicating blocks!</p>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-[#e52a30]">↩️ Undo & Redo</h3>
              <p className="text-sm text-slate-300">Made a mistake? Use Undo to revert changes. Redo brings them back!</p>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-[#e52a30]">💾 Save</h3>
              <p className="text-sm text-slate-300">All changes are stored locally until you click Save. Then they're sent to the database!</p>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-[#e52a30]">🌐 Live Updates</h3>
              <p className="text-sm text-slate-300">After saving, the public website refreshes within 60 seconds to show your changes.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for sidebar */}
      {showInfo && (
        <div
          className="fixed inset-0 bg-black/50 z-30"
          onClick={() => setShowInfo(false)}
        />
      )}

      <div className="min-h-screen bg-slate-950 text-slate-100">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowInfo(!showInfo)}
                className="text-2xl hover:text-[#e52a30] transition"
                title="Open help guide"
              >
                ☰
              </button>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e52a30]/10">
                  <Image src="/logo-red.png" alt="EESTEC" width={30} height={30} />
                </div>
                <div className="text-base leading-tight">
                  <EditableText
                    value={content.site.title}
                    onChange={(v) => setValue(["site", "title"], v)}
                    className="font-semibold text-white"
                    onContextMenu={(e) => showContextMenu(e, ["site", "title"])}
                  />
                  <p className="text-xs text-slate-400">Content Manager</p>
                </div>
              </div>
            </div>
            <nav className="hidden gap-8 text-sm font-medium text-slate-300 md:flex">
              {(content.site.navigation || []).map((item, idx) => (
                <EditableText
                  key={`nav-${idx}`}
                  value={item.label}
                  onChange={(v) => setValue(["site", "navigation", idx, "label"], v)}
                  className="hover:text-white cursor-pointer"
                  onContextMenu={(e) => showContextMenu(e, ["site", "navigation", idx], "item")}
                />
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <button
                onClick={handleUndo}
                disabled={historyIndex === 0}
                className="rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
                title="Undo"
              >
                ↩️
              </button>
              <button
                onClick={handleRedo}
                disabled={historyIndex === history.length - 1}
                className="rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
                title="Redo"
              >
                ↪️
              </button>
              <button
                onClick={handleSave}
                className="rounded-lg bg-[#e52a30] px-4 py-2 text-xs font-semibold text-white hover:bg-[#cf2429] transition"
              >
                💾 Save
              </button>
              <span className="text-xs bg-[#e52a30]/20 text-[#ff6b6b] px-3 py-1 rounded-full">
                {history.length - 1} changes
              </span>
              <Link
                href="/api/auth/signout"
                className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-[#e52a30] hover:text-[#e52a30] transition"
              >
                Sign out
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pb-24 pt-20">
          {/* Hero */}
          <section className="relative rounded-3xl bg-slate-900 p-20 shadow-lg shadow-[#e52a30]/10" onContextMenu={(e) => showContextMenu(e, ["hero"], "section")}>
            <div className="relative z-10 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-8">
                <div className="flex flex-wrap gap-2">
                  {(content.hero.badges || []).map((badge, idx) => (
                    <div
                      key={`badge-${idx}`}
                      onContextMenu={(e) => showContextMenu(e, ["hero", "badges", idx], "item")}
                      className="inline-flex items-center gap-2 rounded-full border border-[#e52a30]/30 bg-[#e52a30]/10 px-3 py-1 text-xs font-semibold text-[#ff6b6b] cursor-pointer hover:border-[#e52a30]/60"
                    >
                      <EditableText value={badge.icon} onChange={(v) => setValue(["hero", "badges", idx, "icon"], v)} className="text-sm" />
                      <EditableText value={badge.label} onChange={(v) => setValue(["hero", "badges", idx, "label"], v)} />
                    </div>
                  ))}
                </div>
                <EditableText value={content.hero.kicker} onChange={(v) => setValue(["hero", "kicker"], v)} className="text-xs uppercase text-[#ff6b6b]" onContextMenu={(e) => showContextMenu(e, ["hero", "kicker"])} />
                <EditableText value={content.hero.title} onChange={(v) => setValue(["hero", "title"], v)} multiline className="text-5xl font-semibold text-white md:text-6xl" onContextMenu={(e) => showContextMenu(e, ["hero", "title"])} />
                <EditableText value={content.hero.subtitle} onChange={(v) => setValue(["hero", "subtitle"], v)} multiline className="max-w-2xl text-xl text-slate-300" onContextMenu={(e) => showContextMenu(e, ["hero", "subtitle"])} />
              </div>
              <div className="relative h-96 rounded-2xl bg-gradient-to-br from-[#e52a30]/20" />
            </div>
          </section>

          {/* News */}
          <section className="space-y-12" onContextMenu={(e) => showContextMenu(e, ["news"], "section")}>
            <div>
              <EditableText value={content.news.title} onChange={(v) => setValue(["news", "title"], v)} className="text-4xl font-semibold text-white" />
              <EditableText value={content.news.subtitle} onChange={(v) => setValue(["news", "subtitle"], v)} className="text-xl text-slate-400 mt-2" />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {(content.news.items || []).map((item, idx) => (
                <div key={item.id || `news-${idx}`} onContextMenu={(e) => showContextMenu(e, ["news", "items", idx], "item")} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-[#e52a30]/50 cursor-pointer group">
                  <div className="h-40 bg-gradient-to-br from-[#e52a30]/20 mb-4 rounded" />
                  <EditableText value={item.title} onChange={(v) => setValue(["news", "items", idx, "title"], v)} className="text-lg font-semibold text-white mb-2" />
                  <EditableText value={item.excerpt} onChange={(v) => setValue(["news", "items", idx, "excerpt"], v)} multiline className="text-sm text-slate-400 mb-3" />
                  <div className="flex justify-between text-xs">
                    <EditableText value={item.date} onChange={(v) => setValue(["news", "items", idx, "date"], v)} className="text-slate-500" />
                    <span className="text-[#e52a30]">{item.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* About */}
          <section onContextMenu={(e) => showContextMenu(e, ["about"], "section")}>
            <EditableText value={content.about.title} onChange={(v) => setValue(["about", "title"], v)} className="text-4xl font-semibold text-white mb-4" />
            <EditableText value={content.about.subtitle} onChange={(v) => setValue(["about", "subtitle"], v)} className="text-xl text-slate-400 mb-8" />
            <div className="space-y-4">
              {(content.about.paragraphs || []).map((p, idx) => (
                <EditableText key={`para-${idx}`} value={p} onChange={(v) => setValue(["about", "paragraphs", idx], v)} multiline className="text-slate-300" />
              ))}
            </div>
            <div className="grid gap-8 md:grid-cols-3 mt-12">
              {(content.about.highlights || []).map((h, idx) => (
                <div key={`highlight-${idx}`} onContextMenu={(e) => showContextMenu(e, ["about", "highlights", idx], "item")} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:border-slate-700 cursor-pointer">
                  <EditableText value={h.eyebrow} onChange={(v) => setValue(["about", "highlights", idx, "eyebrow"], v)} className="text-xs uppercase text-[#e52a30] mb-2" />
                  <EditableText value={h.title} onChange={(v) => setValue(["about", "highlights", idx, "title"], v)} className="text-lg font-semibold text-white mb-2" />
                  <EditableText value={h.description} onChange={(v) => setValue(["about", "highlights", idx, "description"], v)} multiline className="text-sm text-slate-400" />
                </div>
              ))}
            </div>
          </section>

          {/* Partners */}
          <section onContextMenu={(e) => showContextMenu(e, ["partners"], "section")}>
            <EditableText value={content.partners.title} onChange={(v) => setValue(["partners", "title"], v)} className="text-4xl font-semibold text-white mb-4" />
            <EditableText value={content.partners.subtitle} onChange={(v) => setValue(["partners", "subtitle"], v)} className="text-xl text-slate-400 mb-8" />
            <div className="grid gap-6 md:grid-cols-2">
              {(content.partners.items || []).map((partner, idx) => (
                <div key={partner.id || `partner-${idx}`} onContextMenu={(e) => showContextMenu(e, ["partners", "items", idx], "item")} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 flex items-center gap-4 hover:border-[#e52a30]/50 cursor-pointer">
                  <div className="h-12 w-12 rounded-xl bg-[#e52a30]/10" />
                  <div className="flex-1">
                    <EditableText value={partner.name} onChange={(v) => setValue(["partners", "items", idx, "name"], v)} className="font-semibold text-white" />
                    <EditableText value={partner.description} onChange={(v) => setValue(["partners", "items", idx, "description"], v)} className="text-sm text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Events */}
          <section onContextMenu={(e) => showContextMenu(e, ["events"], "section")}>
            <EditableText value={content.events.title} onChange={(v) => setValue(["events", "title"], v)} className="text-4xl font-semibold text-white mb-4" />
            <EditableText value={content.events.subtitle} onChange={(v) => setValue(["events", "subtitle"], v)} className="text-xl text-slate-400 mb-8" />
            <div className="grid gap-6 md:grid-cols-2">
              {(content.events.items || []).map((event, idx) => (
                <div key={event.id || `event-${idx}`} onContextMenu={(e) => showContextMenu(e, ["events", "items", idx], "item")} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-[#e52a30]/50 cursor-pointer">
                  <div className="inline-block bg-[#e52a30]/10 px-3 py-1 rounded-full mb-3">
                    <span className="text-xs font-semibold text-[#ff6b6b]">{event.tag}</span>
                  </div>
                  <EditableText value={event.title} onChange={(v) => setValue(["events", "items", idx, "title"], v)} className="text-lg font-semibold text-white mb-2" />
                  <EditableText value={event.excerpt} onChange={(v) => setValue(["events", "items", idx, "excerpt"], v)} multiline className="text-sm text-slate-400 mb-3" />
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>📍 {event.location}</span>
                    <span>•</span>
                    <EditableText value={event.date} onChange={(v) => setValue(["events", "items", idx, "date"], v)} className="text-slate-500" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <section onContextMenu={(e) => showContextMenu(e, ["timeline"], "section")}>
            <EditableText value={content.timeline.title} onChange={(v) => setValue(["timeline", "title"], v)} className="text-4xl font-semibold text-white mb-4" />
            <EditableText value={content.timeline.subtitle} onChange={(v) => setValue(["timeline", "subtitle"], v)} className="text-xl text-slate-400 mb-8" />
            <div className="space-y-6">
              {(content.timeline.items || []).map((item, idx) => (
                <div key={item.id || `timeline-${idx}`} className="flex gap-6 border-l border-slate-800 pl-6" onContextMenu={(e) => showContextMenu(e, ["timeline", "items", idx], "item")}>
                  <div className="mt-2 h-3 w-3 rounded-full bg-[#e52a30]" />
                  <div className="flex-1 cursor-pointer hover:opacity-80">
                    <EditableText value={item.date} onChange={(v) => setValue(["timeline", "items", idx, "date"], v)} className="text-xs uppercase text-[#ff6b6b]" />
                    <EditableText value={item.title} onChange={(v) => setValue(["timeline", "items", idx, "title"], v)} className="text-lg font-semibold text-white mt-2" />
                    <EditableText value={item.description} onChange={(v) => setValue(["timeline", "items", idx, "description"], v)} multiline className="text-sm text-slate-400 mt-2" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Board */}
          <section onContextMenu={(e) => showContextMenu(e, ["board"], "section")}>
            <EditableText value={content.board.title} onChange={(v) => setValue(["board", "title"], v)} className="text-4xl font-semibold text-white mb-4" />
            <EditableText value={content.board.subtitle} onChange={(v) => setValue(["board", "subtitle"], v)} className="text-xl text-slate-400 mb-8" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {(content.board.members || []).map((member, idx) => (
                <div key={member.id || `member-${idx}`} onContextMenu={(e) => showContextMenu(e, ["board", "members", idx], "item")} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-[#e52a30]/50 cursor-pointer">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e52a30] text-sm font-semibold text-white">
                      {String(member.name)
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1">
                      <EditableText value={member.name} onChange={(v) => setValue(["board", "members", idx, "name"], v)} className="font-semibold text-white" />
                      <EditableText value={member.role} onChange={(v) => setValue(["board", "members", idx, "role"], v)} className="text-sm text-slate-400" />
                    </div>
                  </div>
                  <EditableText value={member.bio} onChange={(v) => setValue(["board", "members", idx, "bio"], v)} multiline className="text-sm text-slate-400" />
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-12" onContextMenu={(e) => showContextMenu(e, ["contact"], "section")}>
            <EditableText value={content.contact.title} onChange={(v) => setValue(["contact", "title"], v)} className="text-3xl font-semibold text-white mb-3" />
            <EditableText value={content.contact.subtitle} onChange={(v) => setValue(["contact", "subtitle"], v)} className="text-slate-400 mb-8" />
            <div className="space-y-4 max-w-2xl">
              <div>
                <p className="text-xs uppercase text-slate-500 mb-1">Location</p>
                <EditableText value={content.contact.location} onChange={(v) => setValue(["contact", "location"], v)} className="text-white" />
              </div>
              <div>
                <p className="text-xs uppercase text-slate-500 mb-1">Email</p>
                <EditableText value={content.contact.email} onChange={(v) => setValue(["contact", "email"], v)} className="text-[#e52a30]" />
              </div>
              <div>
                <p className="text-xs uppercase text-slate-500 mb-1">Phone</p>
                <EditableText value={content.contact.phone} onChange={(v) => setValue(["contact", "phone"], v)} className="text-white" />
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
