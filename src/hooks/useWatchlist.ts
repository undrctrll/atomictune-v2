import { useState, useEffect, useCallback } from "react";

const WATCHLIST_KEY = "atomictune_watchlist";

/**
 * Custom hook untuk mengelola watchlist film (localStorage-based).
 * Film ID disimpan sebagai array string.
 */
export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(WATCHLIST_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = useCallback((filmId: string) => {
    setWatchlist((prev) => {
      if (prev.includes(filmId)) return prev;
      return [...prev, filmId];
    });
  }, []);

  const removeFromWatchlist = useCallback((filmId: string) => {
    setWatchlist((prev) => prev.filter((id) => id !== filmId));
  }, []);

  const toggleWatchlist = useCallback((filmId: string) => {
    setWatchlist((prev) =>
      prev.includes(filmId)
        ? prev.filter((id) => id !== filmId)
        : [...prev, filmId]
    );
  }, []);

  const isInWatchlist = useCallback(
    (filmId: string) => watchlist.includes(filmId),
    [watchlist]
  );

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    toggleWatchlist,
    isInWatchlist,
    count: watchlist.length,
  };
}
