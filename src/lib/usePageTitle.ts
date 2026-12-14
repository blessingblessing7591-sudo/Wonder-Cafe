import { useEffect } from "react";

export function usePageTitle(page: string) {
  useEffect(() => {
    document.title =
      page === "Home" ? "Wonder Café — The Golden Era Collection" : `${page} — Wonder Café`;
  }, [page]);
}
