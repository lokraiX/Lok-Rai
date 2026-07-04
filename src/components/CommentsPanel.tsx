import React, { useState, useEffect } from "react";
import { X, Send, MessageCircle } from "lucide-react";
import { Comment } from "../types";

interface CommentsPanelProps {
  postId: string;
  isOpen: boolean;
  onClose: () => void;
  initialComments: Comment[];
  onAddCommentCount: (postId: string) => void;
}

export default function CommentsPanel({
  postId,
  isOpen,
  onClose,
  initialComments,
  onAddCommentCount
}: CommentsPanelProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentText, setNewCommentText] = useState("");

  // Load comments from localStorage or fallback to initial ones
  useEffect(() => {
    if (!postId) return;
    const stored = localStorage.getItem(`comments-${postId}`);
    if (stored) {
      setComments(JSON.parse(stored));
    } else {
      setComments(initialComments);
    }
  }, [postId, initialComments]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const userComment: Comment = {
      id: Date.now(),
      author: "VibeSeeker_User",
      text: newCommentText.trim(),
      timestamp: "Just now"
    };

    const updated = [...comments, userComment];
    setComments(updated);
    localStorage.setItem(`comments-${postId}`, JSON.stringify(updated));
    setNewCommentText("");
    onAddCommentCount(postId);
  };

  return (
    <div 
      id="comments-panel-overlay"
      className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div 
        id="comments-panel"
        className="w-full max-w-md h-full bg-white/70 backdrop-blur-2xl border-l border-white/40 shadow-2xl flex flex-col justify-between transition-transform duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200/50 flex items-center justify-between bg-white/45">
          <div className="flex items-center gap-2">
            <MessageCircle size={18} className="text-gray-700" />
            <h3 className="font-display font-semibold text-gray-800 text-base">Comments</h3>
          </div>
          <button
            id="comments-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 active:scale-95 transition-all text-gray-500 hover:text-gray-800"
          >
            <X size={18} />
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {comments.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400">
              <MessageCircle size={32} className="stroke-[1.5] mb-2 opacity-60" />
              <p className="text-sm font-medium">No comments yet</p>
              <p className="text-xs">Be the first to share your perspective.</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="flex gap-3 text-sm items-start">
                {/* Simulated Avatar with titanium silver gradient */}
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#d1d5db] via-[#f3f4f6] to-[#ffffff] border border-black/10 flex items-center justify-center font-semibold text-[10px] text-gray-700 shrink-0 uppercase shadow-sm">
                  {comment.author.slice(0, 2)}
                </div>
                <div className="flex-1">
                  <div className="bg-white/50 backdrop-blur-sm p-3 rounded-2xl rounded-tl-none border border-white/60 shadow-sm">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-semibold text-gray-800 text-xs">{comment.author}</span>
                      <span className="text-[9px] font-mono text-gray-400">{comment.timestamp || "1h ago"}</span>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed">{comment.text}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input Form */}
        <form 
          id="comment-input-form"
          onSubmit={handleSubmit} 
          className="p-4 border-t border-gray-200/50 bg-white/45 backdrop-blur-md flex gap-2 items-center"
        >
          <input
            id="comment-text-input"
            type="text"
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            placeholder="Add to the stream..."
            className="flex-1 bg-white/90 border border-gray-300/60 rounded-full px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-gray-400/50 focus:border-transparent text-gray-800 placeholder-gray-400 font-sans shadow-inner transition-all"
          />
          <button
            id="comment-submit-btn"
            type="submit"
            disabled={!newCommentText.trim()}
            className="p-2.5 rounded-full bg-gray-900 text-white hover:bg-gray-800 active:scale-95 transition-transform disabled:opacity-30 disabled:pointer-events-none shadow-sm flex items-center justify-center shrink-0"
          >
            <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}
