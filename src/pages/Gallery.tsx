// @ts-nocheck
import { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Image, ChevronLeft, ChevronRight, X, MapPin, Play, ArrowLeft, ArrowRight, ArrowUpRight, MessageSquare, LayoutGrid, Instagram } from "lucide-react";
import { AXO_SMS_HREF } from "@/lib/constants";
import sandingVideo from "@/assets/gallery-social-sanding.mp4.asset.json";
import beforeAfterVideo from "@/assets/gallery-social-before-after.mp4.asset.json";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface PublicFeedPost {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  category: string | null;
  tags: string[];
  created_at: string;
  images: { id: string; file_url: string; file_type?: string; display_order: number }[];
}

// Import before and after images
import beforeAfter1 from "@/assets/before-after/before-after-1.png";
import beforeAfter2 from "@/assets/before-after/before-after-2.png";
import beforeAfter3 from "@/assets/before-after/before-after-3.png";
import beforeAfter4 from "@/assets/before-after/before-after-4.png";
import beforeAfter5 from "@/assets/before-after/before-after-5.png";
import beforeAfter6 from "@/assets/before-after/before-after-6.png";
import beforeAfter7 from "@/assets/before-after/before-after-7.png";
import beforeAfter8 from "@/assets/before-after/before-after-8.png";
import beforeAfter9 from "@/assets/before-after/before-after-9.png";
import beforeAfter10 from "@/assets/before-after/before-after-10.png";
import beforeAfter11 from "@/assets/before-after/before-after-11.png";
import beforeAfter12 from "@/assets/before-after/before-after-12.png";
import albumCover from "@/assets/before-after/album-cover.png";

interface GalleryProject {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  image_url: string;
  display_order: number;
  is_featured: boolean;
  folder_name?: string;
  parent_folder_id?: string;
}

interface GalleryFolder {
  id: string;
  name: string;
  description: string;
  cover_image_url: string;
  display_order: number;
  project_count?: number;
}

// Image mapping for local imports
const imageMap: Record<string, string> = {
  "before-after-1.png": beforeAfter1,
  "before-after-2.png": beforeAfter2,
  "before-after-3.png": beforeAfter3,
  "before-after-4.png": beforeAfter4,
  "before-after-5.png": beforeAfter5,
  "before-after-6.png": beforeAfter6,
  "before-after-7.png": beforeAfter7,
  "before-after-8.png": beforeAfter8,
  "before-after-9.png": beforeAfter9,
  "before-after-10.png": beforeAfter10,
  "before-after-11.png": beforeAfter11,
  "before-after-12.png": beforeAfter12,
  "album-cover.png": albumCover,
};

// Loaded on demand: the Supabase client touches localStorage at import, which the server render cannot.
const loadSupabase = () => import("@/integrations/supabase/client").then((m) => m.supabase);

const resolveImage = (url?: string) => (url ? imageMap[url] || url : "");

// Album deep-link: /gallery?album=<folder name | slug | folder id | "all">
const slugify = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const albumParamFromUrl = () => {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("album");
};

const Gallery = () => {
  const [projects, setProjects] = useState<GalleryProject[]>([]);
  const [folders, setFolders] = useState<GalleryFolder[]>([]);
  // Album drilldown: "all" = every photo, otherwise folder id
  const [activeAlbum, setActiveAlbum] = useState<"all" | string | null>(null);
  const [lightboxImages, setLightboxImages] = useState<GalleryProject[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [publicPosts, setPublicPosts] = useState<PublicFeedPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<PublicFeedPost | null>(null);
  const [postImageIndex, setPostImageIndex] = useState(0);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const sandingVideoRef = useRef<HTMLVideoElement>(null);
  const beforeAfterVideoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const playVideo = (video: HTMLVideoElement | null) => {
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    const promise = video.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {
        // Autoplay blocked or not ready; will retry on user interaction if needed
      });
    }
  };

  useEffect(() => {
    const videos = [sandingVideoRef.current, beforeAfterVideoRef.current];
    const playAll = () => videos.forEach((v) => playVideo(v));

    // Try immediately on mount
    playAll();

    // Start playing before the section scrolls into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) playVideo(entry.target as HTMLVideoElement);
        });
      },
      { rootMargin: "400px 0px", threshold: 0 }
    );
    videos.forEach((v) => v && observer.observe(v));

    // iOS/Safari: retry as soon as the user scrolls or touches the page (first gesture unlocks autoplay)
    const onGesture = () => playAll();
    window.addEventListener("scroll", onGesture, { passive: true });
    window.addEventListener("touchstart", onGesture, { passive: true });
    window.addEventListener("click", onGesture);

    // Keep trying until playback actually starts (covers low-power mode edge cases)
    const interval = window.setInterval(() => {
      videos.forEach((v) => {
        if (v && v.paused) playVideo(v);
      });
    }, 2500);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onGesture);
      window.removeEventListener("touchstart", onGesture);
      window.removeEventListener("click", onGesture);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    fetchFoldersAndProjects();
    fetchPublicFeedPosts();
  }, []);

  // Open an album straight from the URL, e.g. /gallery?album=stairs
  const albumParamRef = useRef<string | null>(null);
  const albumParamRead = useRef(false);
  const albumParamApplied = useRef(false);
  if (!albumParamRead.current) {
    albumParamRead.current = true;
    albumParamRef.current = albumParamFromUrl();
  }

  useEffect(() => {
    if (albumParamApplied.current || folders.length === 0) return;
    albumParamApplied.current = true;
    const raw = albumParamRef.current;
    if (!raw) return;
    if (raw === "all") {
      setActiveAlbum("all");
      return;
    }
    const wanted = slugify(raw);
    const folder =
      folders.find((f) => f.id === raw) ||
      folders.find((f) => slugify(f.name) === wanted);
    if (folder) setActiveAlbum(folder.id);
  }, [folders]);

  // Keep the URL in step with the album view so it can be shared or reloaded
  useEffect(() => {
    if (typeof window === "undefined") return;
    // Leave the deep link alone until it has been resolved against the folders
    if (!albumParamApplied.current && albumParamRef.current) return;
    const url = new URL(window.location.href);
    if (activeAlbum === null) url.searchParams.delete("album");
    else if (activeAlbum === "all") url.searchParams.set("album", "all");
    else
      url.searchParams.set(
        "album",
        slugify(folders.find((f) => f.id === activeAlbum)?.name || activeAlbum)
      );
    if (url.toString() !== window.location.href)
      window.history.replaceState(null, "", url.toString());
  }, [activeAlbum, folders]);

  // Scroll to top when entering or leaving an album view
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeAlbum]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      switch (event.key) {
        case "Escape":
          handleCloseLightbox();
          break;
        case "ArrowLeft":
          event.preventDefault();
          handlePreviousImage();
          break;
        case "ArrowRight":
          event.preventDefault();
          handleNextImage();
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, lightboxImages.length]);

  // Keep active thumbnail visible in the strip
  useEffect(() => {
    if (!isLightboxOpen || !thumbStripRef.current) return;
    const active = thumbStripRef.current.children[currentImageIndex] as HTMLElement | undefined;
    active?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [currentImageIndex, isLightboxOpen]);

  // Lock body scroll while lightbox is open
  useEffect(() => {
    if (isLightboxOpen || selectedPost) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLightboxOpen, selectedPost]);

  const fetchFoldersAndProjects = async () => {
    try {
      const supabase = await loadSupabase();
      const { data: foldersData, error: foldersError } = await supabase
        .from("gallery_folders")
        .select("*")
        .order("display_order", { ascending: true });

      const { data: projectsData, error: projectsError } = await supabase
        .from("gallery_projects")
        .select("*")
        .order("display_order", { ascending: true });

      if (foldersError) throw foldersError;
      if (projectsError) throw projectsError;

      const foldersWithCounts = (foldersData || []).map((folder) => ({
        ...folder,
        description:
          folder.name === "Before and After"
            ? "Stunning transformations from our floor refinishing projects"
            : folder.description,
        project_count: (projectsData || []).filter((project) => project.parent_folder_id === folder.id).length,
      }));

      setFolders(foldersWithCounts);
      setProjects(projectsData || []);
    } catch (error) {
      console.error("Error fetching gallery data:", error);
      toast({
        title: "Error",
        description: "Failed to load gallery data",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPublicFeedPosts = async () => {
    try {
      const supabase = await loadSupabase();
      const { data: posts, error } = await supabase
        .from("feed_posts")
        .select("id, title, description, location, category, tags, created_at")
        .eq("visibility", "public")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;

      const postIds = (posts || []).map((p) => p.id);
      let images: { id: string; file_url: string; file_type: string; feed_post_id: string; display_order: number }[] = [];
      if (postIds.length > 0) {
        const { data: imgData } = await supabase
          .from("feed_post_images")
          .select("id, file_url, file_type, feed_post_id, display_order")
          .in("feed_post_id", postIds)
          .order("display_order", { ascending: true });
        images = imgData || [];
      }

      setPublicPosts((posts || []).map((p) => ({ ...p, tags: p.tags || [], images: images.filter((img) => img.feed_post_id === p.id) })));
    } catch (err) {
      console.error("Error fetching public feed posts:", err);
    }
  };

  const albumImages = useMemo(() => {
    if (activeAlbum === "all") {
      // Sort by folder display_order first, then project display_order,
      // so All Photos follows the album sequence: Refinish > Installation > Stairs > Custom Jobs > Repairs...
      const folderOrder = new Map(folders.map((f) => [f.id, f.display_order]));
      return [...projects].sort((a, b) => {
        const folderDiff = (folderOrder.get(a.parent_folder_id || "") ?? Infinity) - (folderOrder.get(b.parent_folder_id || "") ?? Infinity);
        if (folderDiff !== 0) return folderDiff;
        return a.display_order - b.display_order;
      });
    }
    if (activeAlbum) return projects.filter((p) => p.parent_folder_id === activeAlbum);
    return [];
  }, [projects, activeAlbum, folders]);

  const activeAlbumName = useMemo(() => {
    if (activeAlbum === "all") return "All Photos";
    return folders.find((f) => f.id === activeAlbum)?.name || "Album";
  }, [activeAlbum, folders]);

  const openLightbox = (images: GalleryProject[], index: number) => {
    setLightboxImages(images);
    setCurrentImageIndex(index);
    setIsLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setIsLightboxOpen(false);
    setLightboxImages([]);
    setCurrentImageIndex(0);
  };

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : lightboxImages.length - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev < lightboxImages.length - 1 ? prev + 1 : 0));
  };

  // Swipe support (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta > 0) handlePreviousImage();
      else handleNextImage();
    }
    touchStartX.current = null;
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Gallery Intro + Folders / Album view */}
      <section className="pt-6 pb-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          {activeAlbum === null ? (
            <>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <h2 className="text-[1.75rem] leading-[1.35] sm:text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-navy mb-4">
                  The Work{" "}
                  <span className="text-gold">Speaks</span>
                  <br className="hidden sm:block" />{" "}
                  <span className="text-gold">for Itself</span>
                </h2>
                <p className="text-grey leading-relaxed text-base md:text-lg">
                  Albums organized by project type — refinishing, installations, and more.
                  <span className="block mt-1 text-navy/70 font-medium">Tap any album to explore the full set.</span>
                </p>
              </div>
              {isLoading ? (
                <div className="text-center py-20">
                  <p className="text-grey text-lg">Loading gallery...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* All Photos album */}
                  {projects.length > 0 && (
                    <Card
                      className="group hover:shadow-gold transition-smooth hover:-translate-y-2 overflow-hidden cursor-pointer"
                      onClick={() => setActiveAlbum("all")}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={resolveImage(projects[0]?.image_url)}
                          alt="All Photos"
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                        />
                        <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                          <div className="text-white text-center">
                            <LayoutGrid className="w-12 h-12 mx-auto mb-2" />
                            <span className="font-medium text-lg">View All Photos</span>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-heading font-semibold text-navy mb-2 group-hover:text-gold transition-smooth">
                          All Photos
                        </h3>
                        <p className="text-grey leading-relaxed">
                          Browse our complete portfolio — {projects.length} photos in one place.
                        </p>
                      </CardContent>
                    </Card>
                  )}

                  {folders.map((folder) => (
                    <Card
                      key={folder.id}
                      className="group hover:shadow-gold transition-smooth hover:-translate-y-2 overflow-hidden cursor-pointer"
                      onClick={() => setActiveAlbum(folder.id)}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={resolveImage(folder.cover_image_url)}
                          alt={folder.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                        />
                        <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                          <div className="text-white text-center">
                            <Image className="w-12 h-12 mx-auto mb-2" />
                            <span className="font-medium text-lg">View Photos</span>
                          </div>
                        </div>
                        {folder.project_count > 0 && (
                          <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                            {folder.project_count} photos
                          </div>
                        )}
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-heading font-semibold text-navy mb-2 group-hover:text-gold transition-smooth">
                          {folder.name}
                        </h3>
                        <p className="text-grey leading-relaxed">{folder.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </>
          ) : (
            /* Album drilldown — uniform grid */
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveAlbum(null)}
                  className="text-navy hover:text-gold"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" /> All Albums
                </Button>
                <div className="min-w-0">
                  <h2 className="text-xl md:text-2xl font-heading font-bold text-navy truncate">{activeAlbumName}</h2>
                  <p className="text-sm text-grey">{albumImages.length} photos — tap any photo to view it full screen.</p>
                </div>
              </div>

              {albumImages.length === 0 ? (
                <div className="text-center py-20">
                  <Image className="w-12 h-12 mx-auto text-grey/40 mb-3" />
                  <p className="text-grey">This album is empty.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                  {albumImages.map((project, index) => (
                    <button
                      key={project.id}
                      type="button"
                      className="group relative aspect-square overflow-hidden rounded-lg bg-muted focus:outline-none focus:ring-2 focus:ring-gold"
                      onClick={() => openLightbox(albumImages, index)}
                      aria-label={`View photo ${index + 1}: ${project.title}`}
                    >
                      <img
                        src={resolveImage(project.image_url)}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
                      />
                      <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-smooth" />
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-8 flex flex-col items-center justify-center gap-2 border-t border-border pt-6 sm:flex-row sm:gap-4">
                <p className="font-body text-base text-navy">Inspired by this project?</p>
                <Button asChild variant="link" className="min-h-11 text-navy focus-visible:ring-2 focus-visible:ring-gold">
                  <Link to="/get-started">Get My Estimate →</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {publicPosts.length > 0 && (
        <section className="py-20 bg-grey-light">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-navy mb-4">
                Recent <span className="text-gradient-gold">Project Updates</span>
              </h2>
              <p className="text-grey max-w-2xl mx-auto">
                See the latest work from our team — real projects, real results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publicPosts.map((post) => (
                <Card
                  key={post.id}
                  className="group hover:shadow-gold transition-smooth hover:-translate-y-2 overflow-hidden cursor-pointer"
                  onClick={() => {
                    setSelectedPost(post);
                    setPostImageIndex(0);
                  }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {post.images.length > 0 ? (
                      (() => {
                        const firstImg = post.images[0];
                        const isVideo = firstImg?.file_type === "video";
                        return isVideo ? (
                          <>
                            <video
                              src={firstImg.file_url}
                              className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                              muted
                              playsInline
                              preload="metadata"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
                              <div className="bg-black/60 rounded-full p-2">
                                <Play className="w-6 h-6 text-white fill-white" />
                              </div>
                            </div>
                          </>
                        ) : (
                          <img
                            src={firstImg?.file_url}
                            alt={post.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                          />
                        );
                      })()
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <Image className="w-16 h-16 text-muted-foreground/40" />
                      </div>
                    )}
                    {post.images.length > 1 && (
                      <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                        {post.images.length} photos
                      </div>
                    )}
                    <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                      <div className="text-white text-center">
                        <Image className="w-12 h-12 mx-auto mb-2" />
                        <span className="font-medium text-lg">View Project</span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="text-lg font-heading font-semibold text-navy mb-1 group-hover:text-gold transition-smooth truncate">
                      {post.title || "Project Update"}
                    </h3>
                    {post.location && (
                      <p className="text-sm text-grey flex items-center gap-1 mb-2">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{post.location}</span>
                      </p>
                    )}
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-[10px] px-2 py-0.5">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Feed Post Lightbox */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setSelectedPost(null)}
        >
          <div className="relative w-full h-full max-w-6xl flex items-center justify-center p-4">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-20 text-white hover:bg-white/20"
              onClick={() => setSelectedPost(null)}
            >
              <X className="w-6 h-6" />
            </Button>

            {selectedPost.images.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPostImageIndex((prev) => (prev > 0 ? prev - 1 : selectedPost.images.length - 1));
                  }}
                >
                  <ChevronLeft className="w-8 h-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPostImageIndex((prev) => (prev < selectedPost.images.length - 1 ? prev + 1 : 0));
                  }}
                >
                  <ChevronRight className="w-8 h-8" />
                </Button>
              </>
            )}

            <div className="flex flex-col items-center justify-center w-full h-full" onClick={(e) => e.stopPropagation()}>
              {(() => {
                const currentImg = selectedPost.images[postImageIndex];
                const isVideo = currentImg?.file_type === "video";
                return isVideo ? (
                  <video
                    src={currentImg.file_url}
                    controls
                    muted
                    playsInline
                    className="max-w-full max-h-[75vh] object-contain rounded-lg"
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <img
                    src={currentImg?.file_url}
                    alt={selectedPost.title}
                    className="max-w-full max-h-[75vh] object-contain rounded-lg"
                  />
                );
              })()}
              <div className="mt-4 text-center text-white">
                <h3 className="text-xl font-heading font-semibold">{selectedPost.title}</h3>
                {selectedPost.description && (
                  <p className="text-white/70 mt-1 max-w-xl">{selectedPost.description}</p>
                )}
                {selectedPost.images.length > 1 && (
                  <div className="mt-2 bg-black/50 inline-block px-3 py-1 rounded-full text-sm">
                    {postImageIndex + 1} / {selectedPost.images.length}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Album Lightbox — contained photo + thumbnail strip */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          onClick={handleCloseLightbox}
        >
          {/* Top bar: counter + close */}
          <div className="flex items-center justify-between px-4 py-3 shrink-0" onClick={(e) => e.stopPropagation()}>
            <div className="bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
              {currentImageIndex + 1} / {lightboxImages.length}
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={handleCloseLightbox}
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>

          {/* Main photo — always contained within the viewport */}
          <div
            className="relative flex-1 min-h-0 flex items-center justify-center px-12 sm:px-16"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {lightboxImages.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePreviousImage();
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>
            )}

            <img
              src={resolveImage(lightboxImages[currentImageIndex]?.image_url)}
              alt={lightboxImages[currentImageIndex]?.title}
              className="max-w-full max-h-full object-contain rounded-lg select-none"
              onClick={(e) => e.stopPropagation()}
              draggable={false}
            />

            {lightboxImages.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextImage();
                }}
                aria-label="Next photo"
              >
                <ChevronRight className="w-8 h-8" />
              </Button>
            )}
          </div>

          {/* Thumbnail strip — 64x64, tap to jump */}
          {lightboxImages.length > 1 && (
            <div className="shrink-0 py-3" onClick={(e) => e.stopPropagation()}>
              <div
                ref={thumbStripRef}
                className="flex gap-2 overflow-x-auto px-4 pb-1 justify-start sm:justify-center"
                style={{ scrollbarWidth: "thin" }}
              >
                {lightboxImages.map((img, index) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setCurrentImageIndex(index)}
                    aria-label={`Go to photo ${index + 1}`}
                    className={`w-16 h-16 shrink-0 rounded-md overflow-hidden transition-all focus:outline-none ${
                      index === currentImageIndex
                        ? "ring-2 ring-gold opacity-100"
                        : "opacity-50 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={resolveImage(img.image_url)}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeAlbum === null && (
        <section aria-labelledby="gallery-estimate-heading" className="bg-navy py-14 text-primary-foreground md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <p className="mb-4 font-body text-sm font-semibold text-gold">YOUR FLOORS COULD BE NEXT</p>
              <h2 id="gallery-estimate-heading" className="mb-5 font-heading text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                Like What You See? Let's Talk About Your Floors.
              </h2>
              <p className="max-w-2xl font-body text-base leading-relaxed text-primary-foreground/80 md:text-lg">
                Every great floor starts with a conversation. Tell us about your project, and we'll help you explore the next steps.
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5">
                <Button asChild size="lg" className="h-auto min-h-12 w-full bg-gold px-7 py-3 text-base font-semibold text-navy hover:bg-gold/90 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto">
                  <Link to="/get-started">Get My Estimate <ArrowRight aria-hidden="true" /></Link>
                </Button>
                <Button asChild variant="link" className="h-auto min-h-12 whitespace-normal px-0 py-3 text-primary-foreground/90 focus-visible:ring-2 focus-visible:ring-gold">
                  <a href={AXO_SMS_HREF}>
                    <MessageSquare aria-hidden="true" /> Prefer texting? Text Us Directly
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Follow Us / Social Loop Section */}
      <section className="py-16 md:py-24 bg-background text-navy overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-10 md:mb-14">
            <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">Follow Us</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              See Us in <span className="text-gold">Action</span>
            </h2>
            <p className="text-grey text-base md:text-lg leading-relaxed">
              Follow along on social media for behind-the-scenes looks at our latest projects.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="sm:col-span-2 lg:col-span-2 rounded-2xl overflow-hidden shadow-elegant bg-muted aspect-[9/16] sm:aspect-[16/9]">
              <video
                ref={sandingVideoRef}
                src={sandingVideo.url}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                onLoadedMetadata={() => playVideo(sandingVideoRef.current)}
                className="w-full h-full object-cover"
                aria-label="Behind the scenes: dust-controlled hardwood floor sanding"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-2 rounded-2xl overflow-hidden shadow-elegant bg-muted aspect-[9/16] sm:aspect-[16/9]">
              <video
                ref={beforeAfterVideoRef}
                src={beforeAfterVideo.url}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                onLoadedMetadata={() => playVideo(beforeAfterVideoRef.current)}
                className="w-full h-full object-cover"
                aria-label="Before and after hardwood floor transformation"
              />
            </div>
          </div>

          <div className="mt-10 md:mt-14 flex flex-col items-center">
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-navy/50">
              More from AXO Floors
            </p>
            <Button
              asChild
              className="h-auto min-h-12 bg-gold px-7 py-3 text-base font-semibold text-navy shadow-soft hover:bg-gold/90 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <a
                href="https://www.instagram.com/axofloors/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow AXO Floors on Instagram: @axofloors (opens in a new tab)"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
                <span className="font-body">@axofloors</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
