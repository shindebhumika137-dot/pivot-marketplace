import { useCallback } from "react";
import { useSearchParams as useRouterSearchParams } from "react-router-dom";
import type { BranchTag } from "../types";

export interface MarketplaceFilters {
  query: string;
  branch: BranchTag | "all";
}

export function useMarketplaceFilters() {
  const [searchParams, setSearchParams] = useRouterSearchParams();

  const filters: MarketplaceFilters = {
    query: searchParams.get("q") ?? "",
    branch: (searchParams.get("branch") as BranchTag | "all") ?? "all",
  };

  const setQuery = useCallback(
    (q: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (q) next.set("q", q);
        else next.delete("q");
        return next;
      });
    },
    [setSearchParams],
  );

  const setBranch = useCallback(
    (branch: BranchTag | "all") => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (branch !== "all") next.set("branch", branch);
        else next.delete("branch");
        return next;
      });
    },
    [setSearchParams],
  );

  const clearFilters = useCallback(() => {
    setSearchParams({});
  }, [setSearchParams]);

  return { filters, setQuery, setBranch, clearFilters };
}
