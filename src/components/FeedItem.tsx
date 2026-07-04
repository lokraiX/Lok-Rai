import React, { useState, useRef, useEffect } from "react";
import { Heart, MessageCircle, Share2, Bookmark, Volume2, VolumeX, ExternalLink, Plus } from "lucide-react";
import { Post, SavedCollection } from "../types";

interface FeedItemProps {
  key?: React.Key;
  post: Post;
  isMuted: boolean;
  onToggleMute: () => void;
  onLike: (postId: string) => void;
  onOpenComments: (post: Post) => void;
  onShare: (post: Post) => void;
  savedCollections: SavedCollection[];
  onAddToCollection: (collectionId: string, postId: string) => void;
  onBookmarkToggle: (postId: string) => void;
}

export default function FeedItem({
  post,
  isMuted,
  onToggleMute,
  onLike,
  onOpenComments,
  onShare,
  savedCollections,
  onAddToCollection,
  onBookmarkToggle
}: FeedItemProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [isCaptionExpanded, setIsCaptionExpanded] = useState(false);
  const [showCollectionsDropdown, setShowCollectionsDropdown] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastTapRef = useRef<number>(0);

  // Intersection Observer for autoplay / pause
  useEffect(() => {
    if (post.type !== "video" || !videoRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().then(() => {
            setIsPlaying(true);
          }).catch((err) => {
            console.log("Autoplay blocked or interrupted:", err);
            setIsPlaying(false);
          });
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.6 } // Needs 60% of video to be visible to play
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [post.type]);

  // Synchronize mute state
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Handle video progress reporting
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setVideoProgress(progress || 0);
    }
  };

  // Double tap to like gesture
  const handleMediaClick = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    
    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      // Double click registered
      if (!post.isLikedByUser) {
        onLike(post.id);
      }
      setShowHeartOverlay(true);
      setTimeout(() => setShowHeartOverlay(false), 800);
    } else {
      // Single click - pause/play video if it is a video
      if (post.type === "video" && videoRef.current) {
        if (isPlaying) {
          videoRef.current.pause();
          setIsPlaying(false);
        } else {
          videoRef.current.play().then(() => {
            setIsPlaying(true);
          });
        }
      }
    }
    lastTapRef.current = now;
  };

  return (
    <div
      ref={containerRef}
      id={`feed-item-${post.id}`}
      className="w-full max-w-[500px] bg-white/40 backdrop-blur-md rounded-3xl border border-white/60 shadow-xl overflow-hidden mb-8 flex flex-col relative transition-all hover:shadow-2xl"
    >
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-200/20 bg-white/20">
        <div className="flex items-center gap-3">
          {/* Creator Avatar with Titanium satin shimmer */}
          <a 
            href={post.authorUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#e5e7eb] via-[#f9fafb] to-[#ffffff] border border-black/10 flex items-center justify-center font-display font-semibold text-xs text-gray-700 shadow-sm shrink-0 uppercase tracking-wider hover:opacity-80 transition-opacity"
          >
            {post.author.slice(0, 2)}
          </a>
          <div className="flex flex-col">
            <a 
              href={post.authorUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold text-xs text-gray-800 hover:underline flex items-center gap-1"
            >
              {post.author}
              <span className="text-[9px] font-mono bg-black/5 text-gray-500 px-1.5 py-0.2 rounded-full font-normal">Pexels</span>
            </a>
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">{post.category}</span>
          </div>
        </div>

        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full hover:bg-black/5 text-gray-500 hover:text-gray-800 transition-colors"
          title="Open in Pexels"
        >
          <ExternalLink size={14} />
        </a>
      </div>

      {/* Main Media Content Container */}
      <div 
        className="relative aspect-[3/4] bg-neutral-900 overflow-hidden cursor-pointer select-none"
        onClick={handleMediaClick}
      >
        {post.type === "video" ? (
          <>
            <video
              ref={videoRef}
              src={post.url}
              poster={post.previewUrl}
              loop
              playsInline
              muted={isMuted}
              onTimeUpdate={handleTimeUpdate}
              className="w-full h-full object-cover"
            />
            
            {/* Custom Play/Pause HUD Indicator */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-opacity pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            )}

            {/* Video Progress Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/25">
              <div 
                className="h-full bg-gradient-to-r from-gray-200 to-white transition-all duration-100"
                style={{ width: `${videoProgress}%` }}
              />
            </div>
          </>
        ) : (
          <img
            src={post.url}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
        )}

        {/* Double Click Heart Overlay Animation */}
        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="animate-ping absolute w-24 h-24 bg-rose-500/10 rounded-full" />
            <Heart size={80} className="text-white fill-rose-500 stroke-rose-600 drop-shadow-2xl animate-bounce [animation-duration:0.6s]" />
          </div>
        )}

        {/* Floating Mute Toggle for Video */}
        {post.type === "video" && (
          <button
            id={`mute-toggle-${post.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            className="absolute bottom-4 right-4 p-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 text-white active:scale-95 transition-all shadow-md z-10"
            title={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        )}
      </div>

      {/* Action Tray & Captions */}
      <div className="p-4 flex flex-col bg-white/30 border-t border-gray-200/10">
        {/* Interaction Bar */}
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-4">
            {/* Like */}
            <button
              id={`like-btn-${post.id}`}
              onClick={() => onLike(post.id)}
              className="flex items-center gap-1.5 text-gray-700 hover:text-rose-600 transition-colors active:scale-90 group"
            >
              <Heart 
                size={20} 
                className={`${post.isLikedByUser ? "text-rose-500 fill-rose-500 stroke-rose-600" : "group-hover:scale-110"} transition-all`} 
              />
              <span className="text-xs font-mono font-bold text-gray-600">
                {post.likes}
              </span>
            </button>

            {/* Comments */}
            <button
              id={`comment-btn-${post.id}`}
              onClick={() => onOpenComments(post)}
              className="flex items-center gap-1.5 text-gray-700 hover:text-blue-600 transition-colors active:scale-90 group"
            >
              <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono font-bold text-gray-600">
                {post.comments.length}
              </span>
            </button>

            {/* Share */}
            <button
              id={`share-btn-${post.id}`}
              onClick={() => onShare(post)}
              className="p-1 rounded-full text-gray-700 hover:text-emerald-600 transition-colors active:scale-90"
              title="Share post"
            >
              <Share2 size={18} />
            </button>
          </div>

          {/* Bookmarking / Collections Dropdown container */}
          <div className="relative">
            <button
              id={`bookmark-btn-${post.id}`}
              onClick={() => {
                onBookmarkToggle(post.id);
                // Reveal dropdown so user can optionally organize into a specific folder
                setShowCollectionsDropdown(!showCollectionsDropdown);
              }}
              className={`p-1 rounded-full text-gray-700 hover:text-amber-500 transition-colors active:scale-90 ${
                post.isBookmarkedByUser ? "text-amber-500" : ""
              }`}
              title="Save to collection"
            >
              <Bookmark size={20} className={post.isBookmarkedByUser ? "fill-amber-500 stroke-amber-600" : ""} />
            </button>

            {/* Collections dropdown menu */}
            {showCollectionsDropdown && (
              <div 
                className="absolute right-0 bottom-8 z-30 w-48 glass-panel rounded-2xl shadow-xl border border-white/70 p-2 text-left animate-in fade-in slide-in-from-bottom-2 duration-200"
                onMouseLeave={() => setShowCollectionsDropdown(false)}
              >
                <div className="px-2 py-1 border-b border-gray-200/40 mb-1 flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold uppercase text-gray-400">Save to Folder</span>
                  <button 
                    onClick={() => setShowCollectionsDropdown(false)}
                    className="text-[10px] text-gray-400 hover:text-gray-600"
                  >
                    Done
                  </button>
                </div>
                {savedCollections.length === 0 ? (
                  <p className="text-[10px] text-gray-400 italic p-2 text-center">No collections created yet.</p>
                ) : (
                  <div className="max-h-32 overflow-y-auto space-y-0.5">
                    {savedCollections.map((col) => {
                      const isSavedInCol = col.postIds.includes(post.id);
                      return (
                        <button
                          key={col.id}
                          onClick={() => onAddToCollection(col.id, post.id)}
                          className={`w-full text-left px-2 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                            isSavedInCol 
                              ? "bg-gray-100 text-gray-900" 
                              : "text-gray-600 hover:bg-black/5"
                          }`}
                        >
                          <span className="truncate">{col.name}</span>
                          {isSavedInCol ? (
                            <span className="text-[9px] font-mono font-semibold text-emerald-600">Saved</span>
                          ) : (
                            <Plus size={10} className="text-gray-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Caption */}
        <div className="text-xs">
          <p className="text-gray-800 leading-relaxed">
            <span className="font-semibold text-gray-900 mr-2">{post.author}</span>
            {isCaptionExpanded ? post.title : `${post.title.slice(0, 75)}${post.title.length > 75 ? "..." : ""}`}
            
            {post.title.length > 75 && (
              <button
                onClick={() => setIsCaptionExpanded(!isCaptionExpanded)}
                className="text-[10px] font-mono font-semibold text-gray-500 hover:text-gray-800 ml-1.5 focus:outline-none uppercase tracking-wide"
              >
                {isCaptionExpanded ? "less" : "more"}
              </button>
            )}
          </p>
        </div>

        {/* View Count for videos, or timestamp for photos */}
        <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-gray-400 select-none">
          {post.type === "video" ? (
            <span>{post.views || "10.5K"} VIEWS</span>
          ) : (
            <span>STATIC POST</span>
          )}
          <span className="uppercase">{post.category} collection</span>
        </div>
      </div>
    </div>
  );
}
