import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON middleware
app.use(express.json());

// Curated high-fidelity master asset pool representing different aesthetic categories
// matching the "Glass White Titanium" premium lifestyle theme.
const AESTHETIC_ASSET_POOL = [
  // ARCHITECTURE
  {
    id: "pool-arch-1",
    type: "photo",
    url: "https://images.pexels.com/photos/1758531/pexels-photo-1758531.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/1758531/pexels-photo-1758531.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Evelina",
    authorUrl: "https://www.pexels.com/@evelina",
    title: "Monolithic angles. Satin steel and white marble meeting light.",
    category: "architecture",
    aspectRatio: "portrait"
  },
  {
    id: "pool-arch-2",
    type: "video",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    previewUrl: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Soren Astrup",
    authorUrl: "https://www.pexels.com/@soren",
    title: "Chasing the quiet moments in concrete giants.",
    category: "architecture",
    aspectRatio: "portrait",
    duration: 15
  },
  {
    id: "pool-arch-3",
    type: "photo",
    url: "https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Nico",
    authorUrl: "https://www.pexels.com/@nico",
    title: "The raw purity of a brutalist stairwell in warm daylight.",
    category: "architecture",
    aspectRatio: "portrait"
  },
  {
    id: "pool-arch-4",
    type: "photo",
    url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Michael",
    authorUrl: "https://www.pexels.com/@michael",
    title: "Reflections of geometric elegance on pristine glass grids.",
    category: "architecture",
    aspectRatio: "portrait"
  },
  {
    id: "pool-arch-5",
    type: "photo",
    url: "https://images.pexels.com/photos/305236/pexels-photo-305236.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/305236/pexels-photo-305236.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Innerspace",
    authorUrl: "https://www.pexels.com/@innerspace",
    title: "Brutalist cement columns meeting clear cloudless skies.",
    category: "architecture",
    aspectRatio: "portrait"
  },
  {
    id: "pool-arch-6",
    type: "photo",
    url: "https://images.pexels.com/photos/3552882/pexels-photo-3552882.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/3552882/pexels-photo-3552882.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Sven-Erik",
    authorUrl: "https://www.pexels.com/@sven",
    title: "Spiraling raw concrete structure capturing dramatic vertical voids.",
    category: "architecture",
    aspectRatio: "portrait"
  },

  // MINIMAL
  {
    id: "pool-min-1",
    type: "photo",
    url: "https://images.pexels.com/photos/4006576/pexels-photo-4006576.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/4006576/pexels-photo-4006576.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Daria Shevtsova",
    authorUrl: "https://www.pexels.com/@daria",
    title: "Morning shadows tracing across brushed bone white interiors.",
    category: "minimal",
    aspectRatio: "portrait"
  },
  {
    id: "pool-min-2",
    type: "photo",
    url: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Kev Space",
    authorUrl: "https://www.pexels.com/@kev",
    title: "Satin shadows lining up on off-white plaster arches.",
    category: "minimal",
    aspectRatio: "portrait"
  },
  {
    id: "pool-min-3",
    type: "photo",
    url: "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Luna Arch",
    authorUrl: "https://www.pexels.com/@luna",
    title: "Chroma and concrete. The beautiful texture of architectural bliss.",
    category: "minimal",
    aspectRatio: "portrait"
  },
  {
    id: "pool-min-4",
    type: "photo",
    url: "https://images.pexels.com/photos/2343467/pexels-photo-2343467.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/2343467/pexels-photo-2343467.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Aura Design",
    authorUrl: "https://www.pexels.com/@aura",
    title: "Soft beige lounge chairs under warm incandescent spots.",
    category: "minimal",
    aspectRatio: "portrait"
  },
  {
    id: "pool-min-5",
    type: "photo",
    url: "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Innerspace",
    authorUrl: "https://www.pexels.com/@innerspace",
    title: "High contrast geometry where sky meets white concrete columns.",
    category: "minimal",
    aspectRatio: "portrait"
  },
  {
    id: "pool-min-6",
    type: "photo",
    url: "https://images.pexels.com/photos/1125136/pexels-photo-1125136.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/1125136/pexels-photo-1125136.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Daria Shevtsova",
    authorUrl: "https://www.pexels.com/@daria",
    title: "Intermittent leaf shadows cast on a pristine titanium satin plate.",
    category: "minimal",
    aspectRatio: "portrait"
  },
  {
    id: "pool-min-7",
    type: "photo",
    url: "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Luna Arch",
    authorUrl: "https://www.pexels.com/@luna",
    title: "Fine marble textures highlighting brushed metallic seams.",
    category: "minimal",
    aspectRatio: "portrait"
  },

  // NATURE
  {
    id: "pool-nat-1",
    type: "photo",
    url: "https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Michael",
    authorUrl: "https://www.pexels.com/@michael",
    title: "Where deep emerald rivers wind through secret stone canyons.",
    category: "nature",
    aspectRatio: "portrait"
  },
  {
    id: "pool-nat-2",
    type: "video",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    previewUrl: "https://images.pexels.com/photos/1424239/pexels-photo-1424239.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Marc Schulte",
    authorUrl: "https://www.pexels.com/@marcschulte",
    title: "Eternal forests blanketed in mist. Natural silence.",
    category: "nature",
    aspectRatio: "portrait",
    duration: 15
  },
  {
    id: "pool-nat-3",
    type: "photo",
    url: "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Michael",
    authorUrl: "https://www.pexels.com/@michael",
    title: "Silent snowfields merging with foggy, slate-gray skylines.",
    category: "nature",
    aspectRatio: "portrait"
  },
  {
    id: "pool-nat-4",
    type: "photo",
    url: "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Evelina",
    authorUrl: "https://www.pexels.com/@evelina",
    title: "Bone white sand dunes sculpted by gentle wind currents.",
    category: "nature",
    aspectRatio: "portrait"
  },
  {
    id: "pool-nat-5",
    type: "photo",
    url: "https://images.pexels.com/photos/931500/pexels-photo-931500.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/931500/pexels-photo-931500.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Nico",
    authorUrl: "https://www.pexels.com/@nico",
    title: "Crashing ocean foam meeting dark obsidian sand.",
    category: "nature",
    aspectRatio: "portrait"
  },
  {
    id: "pool-nat-6",
    type: "photo",
    url: "https://images.pexels.com/photos/2885320/pexels-photo-2885320.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/2885320/pexels-photo-2885320.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Sven-Erik",
    authorUrl: "https://www.pexels.com/@sven",
    title: "Silent pine needles dripping with slow morning dew drops.",
    category: "nature",
    aspectRatio: "portrait"
  },

  // TECH
  {
    id: "pool-tech-1",
    type: "video",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    previewUrl: "https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Innerspace",
    authorUrl: "https://www.pexels.com/@innerspace",
    title: "A journey through clean, sweeping dynamics.",
    category: "tech",
    aspectRatio: "landscape",
    duration: 12
  },
  {
    id: "pool-tech-2",
    type: "photo",
    url: "https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Marc Schulte",
    authorUrl: "https://www.pexels.com/@marcschulte",
    title: "Geometric workspace design highlighting sleek titanium metal lines.",
    category: "tech",
    aspectRatio: "portrait"
  },
  {
    id: "pool-tech-3",
    type: "photo",
    url: "https://images.pexels.com/photos/3802666/pexels-photo-3802666.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/3802666/pexels-photo-3802666.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Evelina",
    authorUrl: "https://www.pexels.com/@evelina",
    title: "Abstract neon circuits glowing through frosted premium glass.",
    category: "tech",
    aspectRatio: "portrait"
  },
  {
    id: "pool-tech-4",
    type: "photo",
    url: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Nico",
    authorUrl: "https://www.pexels.com/@nico",
    title: "Pristine lines of developer screen and brushed alloy laptop keyboards.",
    category: "tech",
    aspectRatio: "landscape"
  },
  {
    id: "pool-tech-5",
    type: "photo",
    url: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Kev Space",
    authorUrl: "https://www.pexels.com/@kev",
    title: "Symmetric server rack panels glowing in beautiful azure shadows.",
    category: "tech",
    aspectRatio: "portrait"
  },

  // URBAN
  {
    id: "pool-urb-1",
    type: "video",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    previewUrl: "https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Nico",
    authorUrl: "https://www.pexels.com/@nico",
    title: "Midnight cruising through neon-soaked metropolitan grids.",
    category: "urban",
    aspectRatio: "landscape",
    duration: 14
  },
  {
    id: "pool-urb-2",
    type: "photo",
    url: "https://images.pexels.com/photos/313782/pexels-photo-313782.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/313782/pexels-photo-313782.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Sven-Erik",
    authorUrl: "https://www.pexels.com/@sven",
    title: "Brooklyn mornings suspended in historic, golden steel trusses.",
    category: "urban",
    aspectRatio: "portrait"
  },
  {
    id: "pool-urb-3",
    type: "photo",
    url: "https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Daria Shevtsova",
    authorUrl: "https://www.pexels.com/@daria",
    title: "Raindrops capturing high-contrast neon signs in a Tokyo evening.",
    category: "urban",
    aspectRatio: "portrait"
  },
  {
    id: "pool-urb-4",
    type: "photo",
    url: "https://images.pexels.com/photos/169647/pexels-photo-169647.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/169647/pexels-photo-169647.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Luna Arch",
    authorUrl: "https://www.pexels.com/@luna",
    title: "Towering skyscraper reflections dancing in rain pools.",
    category: "urban",
    aspectRatio: "portrait"
  },
  {
    id: "pool-urb-5",
    type: "photo",
    url: "https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=1200",
    previewUrl: "https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=400",
    author: "Aura Design",
    authorUrl: "https://www.pexels.com/@aura",
    title: "Elevated highways weaving beautifully into architectural grids.",
    category: "urban",
    aspectRatio: "portrait"
  }
];

// Reusable mock commentary pools
const COMMENTS_POOL = [
  "This color balance is incredibly aesthetic.",
  "Satin and glass... pure perfection.",
  "I could look at this geometric layout all day.",
  "This motion is incredibly therapeutic.",
  "Outstanding lighting! Absolutely breathtaking.",
  "The quiet depth of this frame is marvelous.",
  "Minimalism done right.",
  "Such clean composition and pristine tones.",
  "Pure atmospheric magic here.",
  "This captures silent architecture beautifully.",
  "A perfect loop of sheer serenity.",
  "Exactly the modern glass-titanium vibe I needed.",
  "The contrast of light and shadows is immaculate."
];

const AUTHORS_POOL = [
  "Aesthetic_AI", "Design_Flow", "Satin_Silver", "VibeObserver", "Cyber_Satin",
  "Luna.arch", "Kev_Space", "Aura_Design", "TitaniumPure", "Zen_Living",
  "Rover99", "Wild_Path", "NeoTokyo", "NYC_Local", "GridRider"
];

// Helper seeded random functions
function seedRandom(seed: number): number {
  const s = Math.sin(seed) * 10000;
  return s - Math.floor(s);
}

function seededShuffle<T>(array: T[], seed: number): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomVal = seedRandom(seed + i);
    const j = Math.floor(randomVal * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled;
}

// Custom generator that provides infinite, non-repeating, seeded fallback content
function getSeededFallbackFeed(category: string, page: number, seed: number) {
  let list = AESTHETIC_ASSET_POOL;
  if (category !== "all") {
    list = AESTHETIC_ASSET_POOL.filter(item => item.category === category);
  }

  // Shuffle the list based on the seed
  const shuffled = seededShuffle(list, seed);

  // Set page sizes
  const pageSize = 6;
  let startIndex = (page - 1) * pageSize;
  
  // Wrap and reshuffle with seed variation if we overshoot list length to enable infinite scrolling
  let currentSeed = seed;
  while (startIndex >= shuffled.length && shuffled.length > 0) {
    currentSeed += 77777;
    startIndex -= shuffled.length;
  }

  const finalShuffled = seededShuffle(list, currentSeed);
  const sliced = finalShuffled.slice(startIndex, startIndex + pageSize);

  const posts = sliced.map((item, index) => {
    // Deterministic metrics based on seed + page + index
    const seedOffset = seed + index + (page * 23);
    const likes = Math.floor(seedRandom(seedOffset) * 1200) + 150;
    const viewsVal = Math.floor(seedRandom(seedOffset + 2) * 80) + 10;
    const views = `${viewsVal}K`;

    // Select 2 unique comments deterministically
    const commentIndex1 = Math.floor(seedRandom(seedOffset + 5) * COMMENTS_POOL.length);
    let commentIndex2 = Math.floor(seedRandom(seedOffset + 9) * COMMENTS_POOL.length);
    if (commentIndex1 === commentIndex2) {
      commentIndex2 = (commentIndex1 + 1) % COMMENTS_POOL.length;
    }

    const auth1 = AUTHORS_POOL[Math.floor(seedRandom(seedOffset + 11) * AUTHORS_POOL.length)];
    const auth2 = AUTHORS_POOL[Math.floor(seedRandom(seedOffset + 17) * AUTHORS_POOL.length)];

    const comments = [
      { id: 1, author: auth1, text: COMMENTS_POOL[commentIndex1] },
      { id: 2, author: auth2, text: COMMENTS_POOL[commentIndex2] }
    ];

    return {
      ...item,
      // Create a unique non-conflicting ID for each scrolling element
      id: `${item.id}-seed-${seed}-page-${page}-${index}`,
      likes,
      ...(item.type === "video" ? { views } : {}),
      comments
    };
  });

  return {
    posts,
    has_more: true
  };
}

// API Endpoint to fetch curated or searched feed items from Pexels API
app.get("/api/feed", async (req, res) => {
  const category = (req.query.category as string || "all").toLowerCase();
  const page = parseInt(req.query.page as string || "1", 10);
  const seed = parseInt(req.query.seed as string || "123456", 10);
  const apiKey = process.env.PEXELS_API_KEY;

  // If there is no API key configured, use our beautiful built-in high-fidelity database
  if (!apiKey) {
    const fallbackFeed = getSeededFallbackFeed(category, page, seed);
    return res.json({
      success: true,
      source: "local-aesthetic-fallback",
      posts: fallbackFeed.posts,
      page,
      has_more: true
    });
  }

  try {
    // Map of user-friendly aesthetic terms to search strings on Pexels with multiple query offsets
    // to support query-shifting for non-repeating dynamic contents.
    const categorySearchQueries: Record<string, string[]> = {
      all: [
        "aesthetic minimal design", 
        "concrete architectural shadows", 
        "raw metallic geometry", 
        "minimalist white marble architecture", 
        "satin titanium interior perspective"
      ],
      minimal: [
        "minimalism aesthetic white", 
        "scandinavian off-white textures", 
        "clean architectural shadows bone", 
        "negative space white wall minimalist"
      ],
      architecture: [
        "minimalist architecture brutalism concrete", 
        "modern steel glass pavilion structures", 
        "monolithic industrial geometry cement", 
        "skylight cast shadow raw columns"
      ],
      nature: [
        "fog forest green minimal nature", 
        "emerald deep river canyon rocks", 
        "mountain peak silent snowy landscape", 
        "mossy slow flowing brook woodlands"
      ],
      tech: [
        "clean tech workspace brushed aluminum", 
        "cyberpunk workstation minimal gadgets", 
        "sleek desk setup custom lights design"
      ],
      urban: [
        "neon night aesthetic city street", 
        "metropolitan steel towers twilight bridge", 
        "tokyo rainy asphalt reflections dusk"
      ]
    };

    const queries = categorySearchQueries[category] || categorySearchQueries.all;
    const queryIndex = Math.abs(seed + page) % queries.length;
    const searchQuery = queries[queryIndex];

    // Shift page index from Pexels based on seed for extra freshness
    const pexelsPage = page + (Math.abs(seed) % 6);

    // Fetch both photos and videos in parallel to build an integrated reels/feed format
    const photoUrl = `https://api.pexels.com/v1/search?query=${encodeURIComponent(searchQuery)}&page=${pexelsPage}&per_page=8`;
    const videoUrl = `https://api.pexels.com/videos/search?query=${encodeURIComponent(searchQuery)}&page=${pexelsPage}&per_page=8`;

    const [photoRes, videoRes] = await Promise.all([
      fetch(photoUrl, { headers: { Authorization: apiKey } }).then(r => r.ok ? r.json() : null),
      fetch(videoUrl, { headers: { Authorization: apiKey } }).then(r => r.ok ? r.json() : null)
    ]);

    const posts: any[] = [];

    // Transform photo responses
    if (photoRes && Array.isArray(photoRes.photos)) {
      photoRes.photos.forEach((photo: any) => {
        posts.push({
          id: `pexels-photo-${photo.id}`,
          type: "photo",
          url: photo.src.large2x || photo.src.large,
          previewUrl: photo.src.medium,
          author: photo.photographer,
          authorUrl: photo.photographer_url,
          title: photo.alt || "Aesthetic perspective in light and glass.",
          likes: Math.floor(Math.random() * 1200) + 150,
          category,
          aspectRatio: photo.height > photo.width ? "portrait" : "landscape",
          comments: [
            { id: 1, author: "Aesthetic_AI", text: COMMENTS_POOL[Math.floor(Math.random() * COMMENTS_POOL.length)] },
            { id: 2, author: "VibeObserver", text: COMMENTS_POOL[Math.floor(Math.random() * COMMENTS_POOL.length)] }
          ]
        });
      });
    }

    // Transform video responses
    if (videoRes && Array.isArray(videoRes.videos)) {
      videoRes.videos.forEach((video: any) => {
        // Find a high quality MP4 but reasonable file size
        const mp4File = video.video_files.find(
          (f: any) => f.file_type === "video/mp4" && f.width <= 1920
        ) || video.video_files[0];

        if (mp4File) {
          posts.push({
            id: `pexels-video-${video.id}`,
            type: "video",
            url: mp4File.link,
            previewUrl: video.image,
            author: video.user.name,
            authorUrl: video.user.url,
            title: video.title || "Capturing slow cinema in silent states.",
            likes: Math.floor(Math.random() * 3200) + 400,
            views: `${Math.floor(Math.random() * 80) + 10}K`,
            category,
            aspectRatio: video.height > video.width ? "portrait" : "landscape",
            duration: video.duration,
            comments: [
              { id: 1, author: "Design_Flow", text: COMMENTS_POOL[Math.floor(Math.random() * COMMENTS_POOL.length)] },
              { id: 2, author: "Satin_Silver", text: COMMENTS_POOL[Math.floor(Math.random() * COMMENTS_POOL.length)] }
            ]
          });
        }
      });
    }

    // Interleave photos and videos to keep the feed engaging
    const interleavedPosts: any[] = [];
    const maxLen = Math.max(posts.filter(p => p.type === 'photo').length, posts.filter(p => p.type === 'video').length);
    const photos = posts.filter(p => p.type === 'photo');
    const videos = posts.filter(p => p.type === 'video');

    for (let i = 0; i < maxLen; i++) {
      if (videos[i]) interleavedPosts.push(videos[i]);
      if (photos[i]) interleavedPosts.push(photos[i]);
    }

    return res.json({
      success: true,
      source: "pexels-live-api",
      posts: interleavedPosts,
      page,
      has_more: interleavedPosts.length > 0
    });

  } catch (error) {
    console.error("Error communicating with Pexels API:", error);
    // Gracefully fallback to high-fidelity static items on API failure with seeded uniqueness
    const fallbackFeed = getSeededFallbackFeed(category, page, seed);
    return res.json({
      success: true,
      source: "error-recovery-fallback",
      posts: fallbackFeed.posts,
      page,
      has_more: true
    });
  }
});

// Configure Vite or Static Assets based on Environment
async function main() {
  if (process.env.NODE_ENV !== "production") {
    // Development server with Vite Dev Middleware
    console.log("Setting up Express with Vite Dev Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving static files
    console.log("Setting up Express in static build mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error("Failed to start application server:", err);
});
