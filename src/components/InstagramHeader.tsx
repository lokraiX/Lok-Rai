import React, { useState } from "react";
import { Bookmark, Sparkles, Key, HelpCircle, X, CheckCircle2, RotateCw } from "lucide-react";
import { SavedCollection } from "../types";

interface InstagramHeaderProps {
  currentCategory: string;
  onSelectCategory: (category: string) => void;
  savedCollections: SavedCollection[];
  onOpenCollections: () => void;
  hasApiKey: boolean;
  onRefreshFeed: () => void;
  isRefreshing: boolean;
}

export default function InstagramHeader({
  currentCategory,
  onSelectCategory,
  savedCollections,
  onOpenCollections,
  hasApiKey,
  onRefreshFeed,
  isRefreshing
}: InstagramHeaderProps) {
  const [showConfigGuide, setShowConfigGuide] = useState(false);
  const categories = ["all", "minimal", "architecture", "nature", "tech", "urban"];

  // Count total saved posts across collections
  const totalSavedCount = Array.from(
    new Set(savedCollections.flatMap((c) => c.postIds))
  ).length;

  return (
    <header 
      id="app-header"
      className="sticky top-0 z-40 w-full glass-panel border-b border-white/40 shadow-sm"
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Logo and Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Minimal Titanium Shimmer Icon */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#e5e7eb] via-[#fafafa] to-[#ffffff] border border-black/10 flex items-center justify-center shadow-md">
              <Sparkles size={16} className="text-gray-700" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-display font-extrabold tracking-tight text-gray-900 text-lg leading-tight">
                AESTHETE
              </h1>
              <span className="text-[9px] font-mono font-bold text-gray-500 tracking-wider uppercase flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${hasApiKey ? "bg-emerald-500 animate-pulse" : "bg-amber-400"}`} />
                {hasApiKey ? "Pexels Live Active" : "Curated Archive"}
              </span>
            </div>
          </div>

          {/* Mobile Actions Header */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              id="header-refresh-btn-mobile"
              onClick={onRefreshFeed}
              disabled={isRefreshing}
              className="p-2 rounded-xl bg-white/40 border border-white/60 hover:bg-black/5 text-gray-700 transition-colors flex items-center justify-center active:scale-95"
              title="Refresh Feed"
            >
              <RotateCw size={16} className={isRefreshing ? "animate-spin text-gray-900" : ""} />
            </button>
            <button
              id="header-info-btn-mobile"
              onClick={() => setShowConfigGuide(true)}
              className="p-2 rounded-xl bg-white/40 border border-white/60 hover:bg-black/5 text-gray-600 transition-colors"
              title="API Key Configuration"
            >
              <Key size={16} />
            </button>
            <button
              id="header-bookmark-btn-mobile"
              onClick={onOpenCollections}
              className="p-2 rounded-xl bg-white/40 border border-white/60 hover:bg-black/5 text-gray-700 transition-colors flex items-center gap-1.5"
            >
              <Bookmark size={16} className="fill-gray-700" />
              {totalSavedCount > 0 && (
                <span className="font-mono text-[10px] font-bold bg-gray-900 text-white px-1.5 py-0.2 rounded-full">
                  {totalSavedCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none select-none">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`cat-pill-${cat}`}
              onClick={() => onSelectCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap active:scale-95 border ${
                currentCategory === cat
                  ? "bg-gray-900 text-white border-transparent shadow-md"
                  : "bg-white/40 border-white/60 text-gray-600 hover:bg-white/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            id="header-refresh-btn-desktop"
            onClick={onRefreshFeed}
            disabled={isRefreshing}
            className="px-3 py-1.5 rounded-full bg-white/40 border border-white/60 hover:bg-white/95 text-gray-700 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
            title="Refresh Feed"
          >
            <RotateCw size={14} className={isRefreshing ? "animate-spin text-gray-900" : ""} />
            <span>Refresh</span>
          </button>

          <button
            id="header-info-btn-desktop"
            onClick={() => setShowConfigGuide(true)}
            className="px-3 py-1.5 rounded-full bg-white/40 border border-white/60 hover:bg-white/90 text-gray-600 font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Key size={14} />
            <span>Setup Key</span>
          </button>

          <button
            id="header-bookmark-btn-desktop"
            onClick={onOpenCollections}
            className="px-3.5 py-1.5 rounded-full bg-white/40 border border-white/60 hover:bg-white/95 text-gray-800 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Bookmark size={14} className="fill-gray-700" />
            <span>Saved</span>
            {totalSavedCount > 0 && (
              <span className="font-mono text-[9px] bg-gray-900 text-white px-1.5 py-0.2 rounded-full">
                {totalSavedCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Slide-Down Guide Popover */}
      {showConfigGuide && (
        <div 
          id="config-guide-popover"
          className="absolute left-1/2 -translate-x-1/2 mt-2 w-[calc(100%-2rem)] max-w-md bg-white/90 backdrop-blur-2xl rounded-2xl border border-white/80 shadow-2xl p-5 text-left animate-in fade-in slide-in-from-top-3 duration-300 z-50"
        >
          <div className="flex items-center justify-between mb-3 border-b border-gray-200/40 pb-2">
            <h4 className="font-display font-bold text-gray-800 text-sm flex items-center gap-1.5">
              <Key size={16} className="text-gray-700" />
              Dynamic Pexels Integration
            </h4>
            <button
              onClick={() => setShowConfigGuide(false)}
              className="p-1 rounded-full hover:bg-black/5 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed mb-3">
            By default, this applet displays a gorgeous, hand-curated, zero-API selection of high-fidelity photos and videos directly from Pexels without any API limits.
          </p>

          <div className="bg-black/5 rounded-xl p-3 border border-black/5 mb-3.5">
            <h5 className="text-[10px] font-mono font-bold uppercase text-gray-500 mb-1">To connect live feed:</h5>
            <ol className="list-decimal list-inside text-[11px] text-gray-600 space-y-1">
              <li>Get a free key from <a href="https://www.pexels.com/api/" target="_blank" rel="noopener" className="underline hover:text-black">pexels.com/api</a></li>
              <li>Add <code className="bg-white/80 px-1 py-0.5 rounded text-rose-600 font-mono text-[10px]">PEXELS_API_KEY</code> in the applet's secrets panel</li>
            </ol>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-600 font-medium bg-emerald-50/50 border border-emerald-200/50 rounded-lg p-2">
            <CheckCircle2 size={12} className="shrink-0" />
            <span>Zero Google Studio AI limit consumed. Free & secure proxy.</span>
          </div>
        </div>
      )}
    </header>
  );
}
