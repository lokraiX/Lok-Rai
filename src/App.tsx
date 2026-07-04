import React, { useState, useEffect, useRef } from "react";
import { Sparkles, ArrowUp, Loader2, Compass, AlertCircle, Share2, BookmarkCheck, Heart } from "lucide-react";
import { Post, Comment, SavedCollection } from "./types";
import InstagramHeader from "./components/InstagramHeader";
import FeedItem from "./components/FeedItem";
import CommentsPanel from "./components/CommentsPanel";
import CollectionsModal from "./components/CollectionsModal";
export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [category, setCategory] = useState<string>("all");
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [hasApiKey, setHasApiKey] = useState<boolean>(false);
  const [savedCollections, setSavedCollections] = useState<SavedCollection[]>([]);
  const [activeCommentsPost, setActiveCommentsPost] = useState<Post | null>(null);
  const [isCollectionsModalOpen, setIsCollectionsModalOpen] = useState<boolean>(false);
  
  // Seed state for generating non-repeated randomized feeds
  const [feedSeed, setFeedSeed] = useState<number>(() => Math.floor(Math.random() * 1000000));
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  
  // Custom Toast Message State
  const [toast, setToast] = useState<{ message: string; visible: boolean; type?: "info" | "success" | "like" }>({
    message: "",
    visible: false
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Load Saved Collections & Liked status on mount
  useEffect(() => {
    // Standard aesthetic default folders
    const defaultCollections: SavedCollection[] = [
      { id: "col-minimal", name: "Satin Minimalism", postIds: [] },
      { id: "col-nature", name: "Quiet Nature", postIds: [] },
      { id: "col-architect", name: "Concrete Lines", postIds: [] }
    ];

    const storedCollections = localStorage.getItem("saved-collections");
    if (storedCollections) {
      setSavedCollections(JSON.parse(storedCollections));
    } else {
      setSavedCollections(defaultCollections);
      localStorage.setItem("saved-collections", JSON.stringify(defaultCollections));
    }
  }, []);

  // Fetch feed items
  const fetchFeed = async (cat: string, pageNum: number, append: boolean = false, customSeed?: number) => {
    setIsLoading(true);
    try {
      const activeSeed = customSeed !== undefined ? customSeed : feedSeed;
      const response = await fetch(`/api/feed?category=${cat}&page=${pageNum}&seed=${activeSeed}`);
      if (response.ok) {
        const data = await response.json();
        
        // Mark if backend has Pexels API Key configured
        setHasApiKey(data.source === "pexels-live-api");

        // Sync with local Storage Likes & Bookmarks
        const likedIds = JSON.parse(localStorage.getItem("liked-post-ids") || "[]");
        const bookmarkedIds = Array.from(new Set(
          JSON.parse(localStorage.getItem("saved-collections") || "[]")
            .flatMap((c: SavedCollection) => c.postIds)
        ));

        const transformedPosts = data.posts.map((post: Post) => ({
          ...post,
          isLikedByUser: likedIds.includes(post.id),
          isBookmarkedByUser: bookmarkedIds.includes(post.id)
        }));

        if (append) {
          // Strictly filter out any visual duplicates by both post ID and image/video URL
          setPosts((prev) => {
            const existingIds = prev.map((p) => p.id);
            const existingUrls = prev.map((p) => p.url);
            const filteredNew = transformedPosts.filter((p: Post) => 
              !existingIds.includes(p.id) && !existingUrls.includes(p.url)
            );
            return [...prev, ...filteredNew];
          });
        } else {
          setPosts(transformedPosts);
        }
      }
    } catch (err) {
      console.error("Failed to load feed:", err);
      showToast("Could not sync with feed. Reconnecting...", "info");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  // Fetch on category, page, or seed change
  useEffect(() => {
    fetchFeed(category, page, page > 1, feedSeed);
  }, [category, page, feedSeed]);

  // Handle manual/integrated refresh
  const handleRefreshFeed = () => {
    setIsRefreshing(true);
    const newSeed = Math.floor(Math.random() * 1000000);
    setFeedSeed(newSeed);
    setPage(1);
    scrollToTop();
    showToast("Generated unique aesthetic stream.", "success");
  };

  // Handle category change
  const handleSelectCategory = (cat: string) => {
    if (category === cat) {
      // Tapping current active pill triggers a dynamic feed refresh
      handleRefreshFeed();
    } else {
      setCategory(cat);
      setPage(1);
      // Scroll back to top of feed smoothly
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  // Trigger next page (Infinite Scroll Simulation)
  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
    showToast("Streaming more aesthetic vibes...", "success");
  };

  // Show a beautiful temporary toast
  const showToast = (message: string, type: "info" | "success" | "like" = "success") => {
    setToast({ message, visible: true, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  };

  // Like / Unlike Post logic
  const handleLikePost = (postId: string) => {
    const updated = posts.map((post) => {
      if (post.id === postId) {
        const isLiking = !post.isLikedByUser;
        
        // Save liked list to localstorage
        const likedIds = JSON.parse(localStorage.getItem("liked-post-ids") || "[]");
        if (isLiking) {
          localStorage.setItem("liked-post-ids", JSON.stringify([...likedIds, postId]));
          showToast("Added to your liked archive.", "like");
        } else {
          localStorage.setItem(
            "liked-post-ids",
            JSON.stringify(likedIds.filter((id: string) => id !== postId))
          );
        }

        return {
          ...post,
          isLikedByUser: isLiking,
          likes: isLiking ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    });

    setPosts(updated);
  };

  // Toggle Mute globally across all posts
  const handleToggleMute = () => {
    setIsMuted(!isMuted);
    showToast(isMuted ? "Sound unmuted" : "Sound muted", "info");
  };

  // Share post logic (Native Web Share or Copy fallback)
  const handleSharePost = async (post: Post) => {
    const shareUrl = post.url;
    const shareTitle = `Aesthetic stream by ${post.author}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: post.title,
          url: shareUrl
        });
        showToast("Shared successfully!", "success");
      } catch (err) {
        // user cancelled or failed, fallback to clipboard
        navigator.clipboard.writeText(shareUrl);
        showToast("Link copied to clipboard!", "success");
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      showToast("Link copied to clipboard!", "success");
    }
  };

  // Toggle Bookmark logic (saves to default collection or untoggles)
  const handleBookmarkToggle = (postId: string) => {
    let isNowBookmarked = false;
    
    // Update general posts state
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          isNowBookmarked = !post.isBookmarkedByUser;
          return { ...post, isBookmarkedByUser: isNowBookmarked };
        }
        return post;
      })
    );

    // Update in default 'Satin Minimalism' collection (col-minimal)
    const updatedCollections = savedCollections.map((col) => {
      if (col.id === "col-minimal") {
        const alreadySaved = col.postIds.includes(postId);
        let newIds = [...col.postIds];
        if (isNowBookmarked && !alreadySaved) {
          newIds.push(postId);
          showToast("Saved to Satin Minimalism folder.", "success");
        } else if (!isNowBookmarked && alreadySaved) {
          newIds = newIds.filter((id) => id !== postId);
          showToast("Removed from collections.", "info");
        }
        return { ...col, postIds: newIds };
      }
      return col;
    });

    setSavedCollections(updatedCollections);
    localStorage.setItem("saved-collections", JSON.stringify(updatedCollections));
  };

  // Add post to a SPECIFIC custom collection
  const handleAddToSpecificCollection = (collectionId: string, postId: string) => {
    let message = "";
    const updatedCollections = savedCollections.map((col) => {
      if (col.id === collectionId) {
        const exists = col.postIds.includes(postId);
        let postIds = [...col.postIds];
        if (exists) {
          postIds = postIds.filter((id) => id !== postId);
          message = `Removed from ${col.name}.`;
        } else {
          postIds.push(postId);
          message = `Saved to ${col.name}.`;
        }
        return { ...col, postIds };
      }
      return col;
    });

    setSavedCollections(updatedCollections);
    localStorage.setItem("saved-collections", JSON.stringify(updatedCollections));
    showToast(message, "success");

    // Sync isBookmarked state on App posts
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const isBookmarkedInAny = updatedCollections.some((c) => c.postIds.includes(postId));
          return { ...p, isBookmarkedByUser: isBookmarkedInAny };
        }
        return p;
      })
    );
  };

  // Create custom collection
  const handleCreateNewCollection = (name: string) => {
    const newCol: SavedCollection = {
      id: `col-${Date.now()}`,
      name,
      postIds: []
    };
    const updated = [...savedCollections, newCol];
    setSavedCollections(updated);
    localStorage.setItem("saved-collections", JSON.stringify(updated));
    showToast(`Collection "${name}" created!`, "success");
  };

  // Remove specific post from a collection
  const handleRemoveFromCollection = (collectionId: string, postId: string) => {
    const updated = savedCollections.map((col) => {
      if (col.id === collectionId) {
        return {
          ...col,
          postIds: col.postIds.filter((id) => id !== postId)
        };
      }
      return col;
    });

    setSavedCollections(updated);
    localStorage.setItem("saved-collections", JSON.stringify(updated));
    showToast("Removed from collection.", "info");

    // Sync isBookmarked state on posts
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const isBookmarkedInAny = updated.some((c) => c.postIds.includes(postId));
          return { ...p, isBookmarkedByUser: isBookmarkedInAny };
        }
        return p;
      })
    );
  };

  // Add Comment count simulation when user submits a comment
  const handleAddCommentCount = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            // Trigger trigger comments fetch
            comments: [
              ...post.comments,
              { id: "temp", author: "You", text: "Simulated comment" }
            ]
          };
        }
        return post;
      })
    );
  };

  // Scroll to Top helper
  const scrollToTop = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div 
      id="app-container"
      className="min-h-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] text-gray-800 flex flex-col antialiased font-sans pb-16"
    >
      {/* Dynamic Toast System */}
      {toast.visible && (
        <div 
          id="system-toast"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 glass-panel shadow-2xl rounded-full px-6 py-3 flex items-center gap-2.5 border border-white/80 animate-in fade-in slide-in-from-top-4 duration-300"
        >
          {toast.type === "like" && <Heart size={16} className="text-rose-500 fill-rose-500 animate-bounce" />}
          {toast.type === "success" && <BookmarkCheck size={16} className="text-emerald-500" />}
          {toast.type === "info" && <Sparkles size={16} className="text-blue-500" />}
          <span className="text-xs font-semibold text-gray-800 tracking-wide">{toast.message}</span>
        </div>
      )}

      {/* Glass Sticky Header */}
      <InstagramHeader 
        currentCategory={category}
        onSelectCategory={handleSelectCategory}
        savedCollections={savedCollections}
        onOpenCollections={() => setIsCollectionsModalOpen(true)}
        hasApiKey={hasApiKey}
        onRefreshFeed={handleRefreshFeed}
        isRefreshing={isRefreshing}
      />

      {/* Main Layout Grid */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-4 mt-6 flex flex-col items-center">
        
        {/* Device frame emulator for Titanium feel (Desktop view wraps feed inside elegant titanium rail container) */}
        <div 
          ref={scrollContainerRef}
          id="feed-viewport"
          className="w-full max-w-[500px] flex flex-col items-center overflow-y-auto no-scrollbar scroll-smooth"
        >
          {posts.length === 0 && !isLoading ? (
            <div className="text-center p-12 glass-panel rounded-3xl border border-white/60 max-w-md mt-12 flex flex-col items-center">
              <Compass size={40} className="text-gray-400 mb-4 stroke-[1.5]" />
              <h2 className="font-display font-bold text-gray-800 text-lg mb-2">Feed Currently Empty</h2>
              <p className="text-xs text-gray-500 leading-relaxed mb-4">
                We couldn't retrieve any aesthetic content for this category. Check your internet connection or Pexels API parameters.
              </p>
              <button
                onClick={() => fetchFeed(category, 1)}
                className="px-5 py-2 rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold text-xs transition-colors shadow-sm"
              >
                Retry Refresh
              </button>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center">
              {posts.map((post) => (
                <FeedItem
                  key={post.id}
                  post={post}
                  isMuted={isMuted}
                  onToggleMute={handleToggleMute}
                  onLike={handleLikePost}
                  onOpenComments={(p) => setActiveCommentsPost(p)}
                  onShare={handleSharePost}
                  savedCollections={savedCollections}
                  onAddToCollection={handleAddToSpecificCollection}
                  onBookmarkToggle={handleBookmarkToggle}
                />
              ))}
            </div>
          )}

          {/* Loader or Infinite Trigger */}
          <div className="w-full max-w-[500px] mb-12 flex justify-center">
            {isLoading ? (
              <div className="flex items-center gap-2 p-4 text-gray-400 font-mono text-xs">
                <Loader2 size={16} className="animate-spin text-gray-400" />
                <span>SYNCING ATMOSPHERE...</span>
              </div>
            ) : (
              posts.length > 0 && (
                <button
                  id="load-more-btn"
                  onClick={handleLoadMore}
                  className="w-full py-4 rounded-3xl bg-white/40 hover:bg-white/70 border border-white/60 text-gray-700 font-display font-semibold text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg"
                >
                  <Sparkles size={14} className="animate-pulse" />
                  <span>Load More Vibes</span>
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Floating Utilities */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-2.5">
        <button
          id="scroll-top-btn"
          onClick={scrollToTop}
          className="p-3.5 rounded-full bg-white/60 hover:bg-white/95 text-gray-700 border border-white/80 hover:shadow-lg active:scale-90 transition-all shadow-md flex items-center justify-center"
          title="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      </div>

      {/* Comments Slide-Over Panel */}
      {activeCommentsPost && (
        <CommentsPanel
          postId={activeCommentsPost.id}
          isOpen={!!activeCommentsPost}
          onClose={() => setActiveCommentsPost(null)}
          initialComments={activeCommentsPost.comments}
          onAddCommentCount={handleAddCommentCount}
        />
      )}

      {/* Saved Collections Hub Modal */}
      <CollectionsModal
        isOpen={isCollectionsModalOpen}
        onClose={() => setIsCollectionsModalOpen(false)}
        savedCollections={savedCollections}
        allPosts={posts}
        onCreateCollection={handleCreateNewCollection}
        onRemoveFromCollection={handleRemoveFromCollection}
        onSelectPost={(post) => {
          // Find post in DOM and scroll to it
          const el = document.getElementById(`feed-item-${post.id}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          } else {
            // If post isn't in current feed category, push it into current list temporarily
            setPosts((prev) => [post, ...prev]);
            setTimeout(() => {
              const freshEl = document.getElementById(`feed-item-${post.id}`);
              freshEl?.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 100);
          }
        }}
      />
    </div>
  );
}
