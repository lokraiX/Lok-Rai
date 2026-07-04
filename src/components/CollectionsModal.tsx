import React, { useState } from "react";
import { X, FolderPlus, Bookmark, Film, Image as ImageIcon, Eye } from "lucide-react";
import { Post, SavedCollection } from "../types";

interface CollectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedCollections: SavedCollection[];
  allPosts: Post[];
  onCreateCollection: (name: string) => void;
  onRemoveFromCollection: (collectionId: string, postId: string) => void;
  onSelectPost: (post: Post) => void;
}

export default function CollectionsModal({
  isOpen,
  onClose,
  savedCollections,
  allPosts,
  onCreateCollection,
  onRemoveFromCollection,
  onSelectPost
}: CollectionsModalProps) {
  const [newCollectionName, setNewCollectionName] = useState("");
  const [activeCollectionTab, setActiveCollectionTab] = useState<string>("all");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollectionName.trim()) return;
    onCreateCollection(newCollectionName.trim());
    setNewCollectionName("");
  };

  // Find posts for selected collection
  const getCollectionPosts = () => {
    if (activeCollectionTab === "all") {
      // Find all posts that are bookmarked in ANY collection or have bookmarked status
      const bookmarkedIds = Array.from(
        new Set(savedCollections.flatMap((c) => c.postIds))
      );
      return allPosts.filter((p) => bookmarkedIds.includes(p.id) || p.isBookmarkedByUser);
    }

    const currentCollection = savedCollections.find((c) => c.id === activeCollectionTab);
    if (!currentCollection) return [];
    return allPosts.filter((p) => currentCollection.postIds.includes(p.id));
  };

  const displayedPosts = getCollectionPosts();

  return (
    <div 
      id="collections-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div 
        id="collections-modal"
        className="w-full max-w-2xl bg-white/80 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-gray-200/50 flex items-center justify-between bg-white/45">
          <div className="flex items-center gap-2">
            <Bookmark size={18} className="text-gray-700 fill-gray-700" />
            <h3 className="font-display font-bold text-gray-800 text-lg">Saved Collections</h3>
          </div>
          <button
            id="collections-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 active:scale-95 transition-all text-gray-500 hover:text-gray-800"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Sidebar: Collection Tabs */}
          <div className="w-full md:w-56 border-b md:border-b-0 md:border-r border-gray-200/40 p-4 space-y-4 bg-white/20 overflow-y-auto">
            <div>
              <h4 className="text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase mb-2">My Folders</h4>
              <button
                onClick={() => setActiveCollectionTab("all")}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-all ${
                  activeCollectionTab === "all"
                    ? "bg-gray-900 text-white shadow-sm"
                    : "text-gray-600 hover:bg-black/5"
                }`}
              >
                <span>All Saved</span>
                <span className="font-mono text-[9px] bg-white/10 px-1.5 py-0.5 rounded-full">
                  {Array.from(new Set(savedCollections.flatMap((c) => c.postIds))).length}
                </span>
              </button>

              <div className="mt-2 space-y-1">
                {savedCollections.map((col) => (
                  <button
                    key={col.id}
                    onClick={() => setActiveCollectionTab(col.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-all ${
                      activeCollectionTab === col.id
                        ? "bg-gray-900 text-white shadow-sm"
                        : "text-gray-600 hover:bg-black/5"
                    }`}
                  >
                    <span className="truncate">{col.name}</span>
                    <span className="font-mono text-[9px] bg-black/5 text-gray-500 px-1.5 py-0.5 rounded-full">
                      {col.postIds.length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Create New Collection Form */}
            <form onSubmit={handleSubmit} className="pt-2 border-t border-gray-200/40">
              <label className="text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase mb-2 block">New Folder</label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="Inspiration..."
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  className="flex-1 bg-white border border-gray-300/60 rounded-xl px-2.5 py-1.5 text-[11px] focus:outline-none focus:ring-1 focus:ring-gray-400 text-gray-800 placeholder-gray-400"
                />
                <button
                  type="submit"
                  className="p-1.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 active:scale-95 transition-transform"
                  title="Create Collection"
                >
                  <FolderPlus size={14} />
                </button>
              </div>
            </form>
          </div>

          {/* Right Area: Grid of Saved Items */}
          <div className="flex-1 p-5 overflow-y-auto bg-white/30">
            {displayedPosts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400">
                <Bookmark size={32} className="stroke-[1.5] mb-2 opacity-50" />
                <p className="text-sm font-medium">Empty collection</p>
                <p className="text-xs max-w-xs mt-1">Bookmark aesthetic posts in the feed to organize them here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {displayedPosts.map((post) => (
                  <div 
                    key={post.id}
                    className="relative aspect-[3/4] rounded-2xl overflow-hidden group shadow-sm border border-white/50 bg-gray-100"
                  >
                    <img 
                      src={post.previewUrl} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Dark gradient overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-full flex items-center gap-1">
                          {post.type === 'video' ? <Film size={8} /> : <ImageIcon size={8} />}
                          {post.type.toUpperCase()}
                        </span>
                        
                        {activeCollectionTab !== "all" && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onRemoveFromCollection(activeCollectionTab, post.id);
                            }}
                            className="p-1 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-100 transition-all text-[9px] font-semibold"
                            title="Remove"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="flex flex-col items-start gap-1">
                        <p className="text-[10px] text-white/90 font-medium line-clamp-2 leading-tight">
                          {post.title}
                        </p>
                        <button
                          onClick={() => {
                            onSelectPost(post);
                            onClose();
                          }}
                          className="w-full mt-1.5 py-1 bg-white/90 hover:bg-white text-gray-900 font-semibold rounded-lg text-[10px] transition-colors flex items-center justify-center gap-1"
                        >
                          <Eye size={10} /> View Post
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
