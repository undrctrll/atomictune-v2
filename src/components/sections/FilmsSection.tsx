import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X, Loader2, Play, ExternalLink, Search, Filter, Bookmark, Plus, Check } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useWatchlist } from "@/hooks/useWatchlist";

/**
 * Extracts a YouTube video ID from various URL formats.
 * Handles: youtube.com/watch?v=, youtu.be/, youtube.com/embed/,
 * youtube.com/v/, URLs with extra params (?si=, &t=, &list=, ?feature=share), etc.
 */
function getYouTubeId(url: string): string | null {
  if (!url) return null;

  // Trim whitespace
  const trimmed = url.trim();

  // Try URL parsing approach first (handles all query param variations)
  try {
    const urlObj = new URL(trimmed);
    const hostname = urlObj.hostname.replace("www.", "");

    // youtube.com/watch?v=XXXXXXXXXXX
    if ((hostname === "youtube.com" || hostname === "m.youtube.com") && urlObj.pathname === "/watch") {
      const id = urlObj.searchParams.get("v");
      if (id && /^[a-zA-Z0-9_-]{11}$/.test(id)) return id;
    }

    // youtube.com/embed/XXXXXXXXXXX or youtube.com/v/XXXXXXXXXXX
    if (hostname === "youtube.com" || hostname === "m.youtube.com") {
      const embedMatch = urlObj.pathname.match(/^\/(?:embed|v)\/([a-zA-Z0-9_-]{11})/);
      if (embedMatch) return embedMatch[1];
    }

    // youtu.be/XXXXXXXXXXX
    if (hostname === "youtu.be") {
      const id = urlObj.pathname.slice(1).split("/")[0];
      if (id && /^[a-zA-Z0-9_-]{11}$/.test(id)) return id;
    }

    // youtube-nocookie.com/embed/XXXXXXXXXXX
    if (hostname === "youtube-nocookie.com") {
      const embedMatch = urlObj.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{11})/);
      if (embedMatch) return embedMatch[1];
    }
  } catch {
    // Not a valid URL, try regex fallback
  }

  // Regex fallback for edge cases
  const regexMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|v\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
  if (regexMatch) return regexMatch[1];

  // Raw 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  return null;
}

/**
 * Returns the direct YouTube watch URL for a given video ID.
 */
function getYouTubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

const FilmsSection = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<any | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [embedError, setEmbedError] = useState(false);
  const [films, setFilms] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Search, Filter & Pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  const { watchlist, toggleWatchlist, isInWatchlist } = useWatchlist();

  // Extract unique genres for filter options
  const genres = useMemo(() => {
    const allGenres = films.flatMap(f => f.genre.split(", ").map((g: string) => g.trim()));
    return ["All", ...Array.from(new Set(allGenres))].sort();
  }, [films]);

  // Filter films based on search and genre
  const filteredFilms = useMemo(() => {
    return films.filter(film => {
      const matchesSearch = film.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            film.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGenre = selectedGenre === "All" || film.genre.includes(selectedGenre);
      return matchesSearch && matchesGenre;
    });
  }, [films, searchQuery, selectedGenre]);

  // Pagionation logic
  const totalPages = Math.ceil(filteredFilms.length / itemsPerPage);
  const currentFilms = filteredFilms.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedGenre]);

  useEffect(() => {
    const fetchFilms = async () => {
      setIsLoading(true);
      const { data, error } = await supabase.from('films').select('*').order('created_at', { ascending: false });
      if (!error && data) {
        setFilms(data);
      }
      setIsLoading(false);
    };
    fetchFilms();
  }, []);

  const handleCloseModal = () => {
    setSelected(null);
    setShowTrailer(false);
    setEmbedError(false);
  };

  const handleWatchTrailer = () => {
    setEmbedError(false);
    setShowTrailer(true);
  };

  const handleBackToDetails = () => {
    setShowTrailer(false);
    setEmbedError(false);
  };

  const youtubeId = selected?.trailer_url ? getYouTubeId(selected.trailer_url) : null;

  return (
    <section id="films" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Our Films</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Explore Our <span className="gradient-text">Collection</span>
          </h2>
        </motion.div>

        {/* Search & Filter Bar */}
        <div className="max-w-4xl mx-auto mb-10 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search films by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
            />
          </div>
          <div className="relative min-w-[200px]">
            <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground z-10" />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm appearance-none cursor-pointer"
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20 min-h-[300px]">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : filteredFilms.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground min-h-[300px] flex items-center justify-center bg-card/30 rounded-2xl border border-border/50">
            <p>No films found matching your search or filter criteria.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentFilms.map((film, i) => (
              <motion.div
                key={film.id || film.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative group cursor-pointer rounded-xl overflow-hidden border border-border"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setSelected(film)}
              >
                <img
                  src={film.poster}
                  alt={film.title}
                  loading="lazy"
                  className="w-full aspect-[2/3] object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Hover popup */}
                <AnimatePresence>
                  {hovered === i && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute inset-0 flex flex-col justify-end p-4"
                      style={{ background: "linear-gradient(transparent 20%, hsla(220,20%,7%,0.95) 70%)" }}
                    >
                      <h3 className="font-display font-bold text-foreground text-sm md:text-base">{film.title}</h3>
                      <p className="text-xs text-primary mt-0.5">{film.genre}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-xs text-foreground font-semibold">{film.rating}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{film.description}</p>

                      {/* Trailer badge on card hover */}
                      {film.trailer_url && getYouTubeId(film.trailer_url) && (
                        <div className="flex items-center gap-1.5 mt-2">
                          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30">
                            <Play size={10} className="text-primary fill-primary" />
                            <span className="text-[10px] text-primary font-medium">Trailer</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Always-visible title & Watchlist indicator */}
                {hovered !== i && (
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/95 via-background/80 to-transparent">
                    <div className="flex justify-between items-end gap-2">
                      <h3 className="font-display font-semibold text-foreground text-sm md:text-base leading-tight drop-shadow-md">{film.title}</h3>
                      {isInWatchlist(film.id || film.title) && (
                        <Bookmark size={16} className="text-primary fill-primary flex-shrink-0 drop-shadow-md" />
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-12 gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPage(idx + 1)}
                      className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${
                        currentPage === idx + 1 
                          ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                          : "bg-card border border-border hover:bg-secondary text-foreground"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Detail / Trailer modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            style={{ background: "hsla(220,20%,7%,0.85)", backdropFilter: "blur(8px)" }}
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="glass rounded-2xl overflow-hidden max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                {showTrailer && youtubeId ? (
                  /* ── Trailer View ───────────────────────────────── */
                  <motion.div
                    key="trailer"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Trailer header */}
                    <div className="flex items-center justify-between px-5 py-3 border-b border-border/50">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={handleBackToDetails}
                          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                          Back
                        </button>
                        <span className="text-sm text-border">|</span>
                        <h3 className="text-sm font-display font-semibold text-foreground truncate">
                          {selected.title} — <span className="gradient-text">Trailer</span>
                        </h3>
                      </div>
                      <button onClick={handleCloseModal} className="text-muted-foreground hover:text-foreground transition-colors">
                        <X size={20} />
                      </button>
                    </div>

                    {/* YouTube embed or error fallback */}
                    {embedError ? (
                      /* ── Embed blocked fallback ── */
                      <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mb-5">
                          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="hsl(0, 84%, 60%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <line x1="12" y1="8" x2="12" y2="12"/>
                            <line x1="12" y1="16" x2="12.01" y2="16"/>
                          </svg>
                        </div>
                        <h4 className="text-lg font-display font-bold text-foreground mb-2">
                          Video tidak bisa diputar di sini
                        </h4>
                        <p className="text-sm text-muted-foreground max-w-md mb-6">
                          Video ini mungkin melarang embedding, atau browser memblokir pemutaran otomatis. 
                          Kamu bisa menonton langsung di YouTube.
                        </p>
                        <a
                          href={getYouTubeWatchUrl(youtubeId)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-300 hover:scale-105"
                          style={{
                            background: "linear-gradient(135deg, #FF0000, #CC0000)",
                            color: "#fff",
                            boxShadow: "0 4px 20px rgba(255, 0, 0, 0.3)",
                          }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                          </svg>
                          Tonton di YouTube
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    ) : (
                      /* ── Iframe embed ── */
                      <div className="relative w-full bg-black" style={{ paddingBottom: "56.25%" }}>
                        {/* Loading spinner behind iframe */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Loader2 className="w-8 h-8 animate-spin text-primary" />
                        </div>
                        <iframe
                          className="absolute inset-0 w-full h-full"
                          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`}
                          title={`${selected.title} Trailer`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                          style={{ border: "none" }}
                          onError={() => setEmbedError(true)}
                        />
                      </div>
                    )}

                    {/* "Open in YouTube" small link below player */}
                    {!embedError && (
                      <div className="flex justify-end px-5 py-2 border-t border-border/30">
                        <a
                          href={getYouTubeWatchUrl(youtubeId)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                        >
                          Buka di YouTube
                          <ExternalLink size={11} />
                        </a>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  /* ── Detail View ────────────────────────────────── */
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col md:flex-row"
                  >
                    {/* Poster */}
                    <div className="relative flex-shrink-0">
                      <img src={selected.poster} alt={selected.title} className="w-full md:w-56 aspect-[2/3] object-cover" />
                      {/* Play overlay on poster */}
                      {youtubeId && (
                        <button
                          onClick={handleWatchTrailer}
                          className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 group/play"
                        >
                          <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg shadow-primary/30 group-hover/play:scale-110 transition-transform duration-300">
                            <Play size={28} className="text-primary-foreground fill-primary-foreground ml-1" />
                          </div>
                        </button>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-6 flex flex-col justify-center flex-1">
                      <button onClick={handleCloseModal} className="self-end text-muted-foreground hover:text-foreground mb-2 transition-colors">
                        <X size={20} />
                      </button>
                      <h3 className="text-2xl font-display font-bold gradient-text">{selected.title}</h3>
                      <p className="text-sm text-primary mt-1">{selected.genre}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-semibold text-foreground">{selected.rating}/10</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{selected.description}</p>

                      {/* Buttons */}
                      <div className="flex flex-wrap gap-3 mt-6">
                        {youtubeId && (
                          <motion.button
                            onClick={handleWatchTrailer}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-300"
                            style={{
                              background: "linear-gradient(135deg, hsl(199, 78%, 48%), hsl(210, 100%, 70%))",
                              color: "hsl(220, 20%, 7%)",
                              boxShadow: "0 4px 15px hsla(199, 78%, 48%, 0.35)",
                            }}
                          >
                            <Play size={18} className="fill-current" />
                            Watch Trailer
                          </motion.button>
                        )}
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWatchlist(selected.id || selected.title);
                          }}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className={`flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-300 border ${
                            isInWatchlist(selected.id || selected.title)
                              ? "bg-primary/10 border-primary/30 text-primary"
                              : "bg-card border-border hover:bg-secondary hover:border-border/80 text-foreground"
                          }`}
                        >
                          {isInWatchlist(selected.id || selected.title) ? (
                            <>
                              <Check size={18} /> In Watchlist
                            </>
                          ) : (
                            <>
                              <Plus size={18} /> Add to Watchlist
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FilmsSection;
