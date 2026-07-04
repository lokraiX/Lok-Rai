export interface Comment {
  id: string | number;
  author: string;
  text: string;
  timestamp?: string;
}

export interface Post {
  id: string;
  type: "photo" | "video";
  url: string;
  previewUrl: string;
  author: string;
  authorUrl: string;
  title: string;
  likes: number;
  views?: string;
  category: string;
  aspectRatio: "portrait" | "landscape";
  duration?: number;
  comments: Comment[];
  isLikedByUser?: boolean;
  isBookmarkedByUser?: boolean;
}

export interface SavedCollection {
  id: string;
  name: string;
  postIds: string[];
}
