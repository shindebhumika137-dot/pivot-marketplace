import {
  BrainCircuit,
  Camera,
  Code2,
  Cpu,
  MonitorSmartphone,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { ProductCard } from "../components/ProductCard";
import { QuickSellModal } from "../components/QuickSellModal";
import { VerifiedBadge } from "../components/VerifiedBadge";
import { useListings } from "../context/ListingsContext";
import { categories, recentActivity, topSellers } from "../data/mockListings";
import { useMarketplaceFilters } from "../hooks/useSearchParams";
import type { BranchTag } from "../types";

const branches: { tag: BranchTag; icon: React.ElementType; label: string }[] = [
  { tag: "ENTC", icon: Cpu, label: "ENTC" },
  { tag: "AI&ML", icon: BrainCircuit, label: "AI&ML" },
  { tag: "CSE", icon: Code2, label: "CSE" },
  { tag: "IT", icon: MonitorSmartphone, label: "IT" },
];

const TRENDING_IDS = [2, 7, 10, 1];

type StatDef = {
  id: string;
  label: string;
  value: number;
  icon: React.ElementType;
  suffix: string;
  prefix?: boolean;
};

function StatCard({ stat, index }: { stat: StatDef; index: number }) {
  const Icon = stat.icon;
  return (
    <motion.div
      key={stat.id}
      data-ocid={`dashboard.stats.${stat.id}.card`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3 shadow-subtle"
    >
      <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
        <Icon size={17} className="text-accent" />
      </div>
      <div className="min-w-0">
        <p className="text-xl font-bold text-foreground leading-none">
          {stat.prefix ? `$${stat.value}` : stat.value}
          {stat.suffix}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5 truncate">
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

export function Dashboard() {
  const { filters, setQuery, setBranch } = useMarketplaceFilters();
  const [inputValue, setInputValue] = useState(filters.query);
  const [quickSellOpen, setQuickSellOpen] = useState(false);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Sync input with URL state
  useEffect(() => {
    setInputValue(filters.query);
  }, [filters.query]);

  const { listings } = useListings();

  const statsData = useMemo<StatDef[]>(
    () => [
      {
        id: "listings",
        label: "Active Listings",
        value: listings.length,
        icon: ShoppingBag,
        suffix: "",
      },
      {
        id: "categories",
        label: "Categories",
        value: 6,
        icon: Tag,
        suffix: "",
      },
      {
        id: "sellers",
        label: "Verified Sellers",
        value: listings.filter((l) => l.seller_verified).length,
        icon: Users,
        suffix: "",
      },
      {
        id: "avg_price",
        label: "Avg. Price",
        value: listings.length
          ? Math.round(
              listings.reduce((s, l) => s + l.price, 0) / listings.length,
            )
          : 0,
        icon: TrendingUp,
        suffix: "$",
        prefix: true,
      },
    ],
    [listings],
  );

  const filteredListings = useMemo(() => {
    let items = listings;
    if (filters.branch !== "all") {
      items = items.filter((l) => l.branch_tag === filters.branch);
    }
    if (filters.query.trim()) {
      const q = filters.query.toLowerCase();
      items = items.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q) ||
          l.seller_name.toLowerCase().includes(q) ||
          l.branch_tag.toLowerCase().includes(q),
      );
    }
    return items;
  }, [filters, listings]);

  const trendingListings = useMemo(
    () =>
      TRENDING_IDS.map((id) => listings.find((l) => l.id === id)).filter(
        Boolean,
      ) as typeof listings,
    [listings],
  );

  const isFiltering = filters.branch !== "all" || filters.query.trim() !== "";

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(e.target.value);
    setQuery(e.target.value);
  }

  function handleSearchClear() {
    setInputValue("");
    setQuery("");
  }

  function handleBranchClick(tag: BranchTag) {
    setBranch(filters.branch === tag ? "all" : tag);
  }

  return (
    <div className="flex flex-col lg:flex-row gap-0 min-h-full">
      {/* ── Main column ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* ── Sticky search + filter bar ── */}
        <div
          ref={filterBarRef}
          className="sticky top-0 md:top-0 z-20 bg-background/95 backdrop-blur-md border-b border-border px-4 md:px-6 pt-4 pb-3"
        >
          {/* Search */}
          <div className="relative mb-3">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <input
              data-ocid="dashboard.search_input"
              type="text"
              placeholder="Pass it on instead of buying new..."
              value={inputValue}
              onChange={handleSearchChange}
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth shadow-subtle"
            />
            {inputValue && (
              <button
                type="button"
                onClick={handleSearchClear}
                data-ocid="dashboard.search_clear_button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Branch filters */}
          <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-none -mx-0.5 px-0.5">
            {branches.map((b) => {
              const Icon = b.icon;
              const active = filters.branch === b.tag;
              return (
                <button
                  key={b.tag}
                  type="button"
                  data-ocid={`dashboard.branch.${b.tag.toLowerCase().replace("&", "_")}.tab`}
                  onClick={() => handleBranchClick(b.tag)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium shrink-0 transition-smooth border ${
                    active
                      ? "bg-accent text-accent-foreground border-accent shadow-subtle"
                      : "bg-card text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"
                  }`}
                >
                  <Icon size={14} />
                  {b.label}
                </button>
              );
            })}
            {filters.branch !== "all" && (
              <button
                type="button"
                data-ocid="dashboard.branch.clear.tab"
                onClick={() => setBranch("all")}
                className="flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium shrink-0 bg-muted text-muted-foreground border border-border hover:bg-card transition-smooth"
              >
                <X size={11} /> All
              </button>
            )}
          </div>
        </div>

        {/* ── Page content below sticky bar ── */}
        <div className="px-4 md:px-6 py-5 flex flex-col gap-8">
          {/* ── Hero Bento Stats ── (hide when filtering) */}
          {!isFiltering && (
            <section data-ocid="dashboard.stats.section">
              {/* Welcome hero card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="relative bg-card border border-accent/20 rounded-2xl overflow-hidden mb-4 p-5 md:p-6 shadow-subtle"
              >
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4" />
                </div>
                <div className="relative flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <Sparkles size={15} className="text-accent" />
                      <span className="text-xs font-semibold text-accent uppercase tracking-widest">
                        Student Marketplace
                      </span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
                      Pass it on.
                      <br />
                      <span className="text-accent">Not into storage.</span>
                    </h1>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                      Buy and sell campus essentials with verified peers. From
                      textbooks to electronics — find it here.
                    </p>
                  </div>
                  <button
                    type="button"
                    data-ocid="dashboard.hero.quicksell_button"
                    onClick={() => setQuickSellOpen(true)}
                    className="flex items-center gap-2 badge-verified px-4 py-2.5 text-sm font-semibold hover:opacity-90 transition-smooth shrink-0"
                  >
                    <Zap size={14} />
                    Quick Sell
                  </button>
                </div>
              </motion.div>

              {/* Stats row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {statsData.map((stat, i) => (
                  <StatCard key={stat.id} stat={stat} index={i} />
                ))}
              </div>
            </section>
          )}

          {/* ── Trending / Featured section ── (hide when filtering) */}
          {!isFiltering && (
            <section data-ocid="dashboard.trending.section">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <TrendingUp size={15} className="text-accent" />
                  Trending This Week
                </h2>
                <span className="text-xs text-muted-foreground">
                  {trendingListings.length} picks
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {trendingListings.map((listing, i) => (
                  <motion.div
                    key={`trending-${listing.id}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.07 }}
                  >
                    <ProductCard listing={listing} index={i + 1} />
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {/* ── All listings / filtered results ── */}
          <section data-ocid="dashboard.listings.section">
            {isFiltering && (
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-foreground">
                  {filteredListings.length} result
                  {filteredListings.length !== 1 ? "s" : ""}
                  {filters.branch !== "all" && (
                    <span className="ml-2 text-accent">{filters.branch}</span>
                  )}
                  {filters.query.trim() && (
                    <span className="ml-1 text-muted-foreground font-normal">
                      for &ldquo;{filters.query}&rdquo;
                    </span>
                  )}
                </h2>
                <button
                  type="button"
                  data-ocid="dashboard.clear_filters_button"
                  onClick={() => {
                    handleSearchClear();
                    setBranch("all");
                  }}
                  className="text-xs text-accent hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}
            {!isFiltering && (
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-sm font-bold text-foreground">
                  All Listings
                </h2>
                <span className="text-xs text-muted-foreground">
                  {filteredListings.length} items
                </span>
              </div>
            )}

            {filteredListings.length === 0 ? (
              <motion.div
                data-ocid="dashboard.empty_state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                  <Search
                    size={28}
                    className="text-muted-foreground opacity-50"
                  />
                </div>
                <p className="text-base font-semibold text-foreground mb-1">
                  No listings found
                </p>
                <p className="text-sm text-muted-foreground mb-4 max-w-xs">
                  Try a different keyword or switch to another branch.
                </p>
                <button
                  type="button"
                  data-ocid="dashboard.empty_state.clear_button"
                  onClick={() => {
                    handleSearchClear();
                    setBranch("all");
                  }}
                  className="px-4 py-2 rounded-xl bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-smooth"
                >
                  Clear filters
                </button>
              </motion.div>
            ) : (
              <div className="grid-bento" data-ocid="dashboard.product.list">
                {filteredListings.map((listing, i) => (
                  <motion.div
                    key={`listing-${listing.id}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: i * 0.04 }}
                  >
                    <ProductCard listing={listing} index={i + 1} />
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* ── Right sidebar ── */}
      <aside className="w-full lg:w-72 shrink-0 border-t lg:border-t-0 lg:border-l border-border bg-card/50 px-4 py-5 flex flex-col gap-5">
        {/* Quick Sell Bento card */}
        <motion.button
          type="button"
          data-ocid="dashboard.quicksell.open_modal_button"
          onClick={() => setQuickSellOpen(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className="bg-accent/10 border border-accent/30 rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:bg-accent/20 transition-smooth shadow-subtle w-full text-left"
          aria-label="Open Quick Sell"
        >
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0 shadow-subtle">
            <Camera size={19} className="text-accent-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-foreground">Quick Sell</p>
            <p className="text-xs text-muted-foreground leading-tight">
              Snap a photo — AI fills the form
            </p>
          </div>
          <Zap size={14} className="text-accent shrink-0 ml-auto" />
        </motion.button>

        {/* Top Sellers */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-subtle">
          <h3 className="text-sm font-bold text-foreground mb-3">
            Top Sellers this Week
          </h3>
          <div className="flex flex-col gap-3">
            {topSellers.map((seller, si) => (
              <div
                key={`seller-${seller.name}`}
                data-ocid={`dashboard.sellers.item.${si + 1}`}
                className="flex items-center gap-2.5"
              >
                <ImageWithFallback
                  src={seller.avatar}
                  alt={seller.name}
                  className="w-9 h-9 rounded-full object-cover shrink-0 ring-2 ring-border"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {seller.name}
                  </p>
                  {seller.verified && <VerifiedBadge size="sm" />}
                </div>
                <span className="flex items-center gap-0.5 text-xs text-amber-500 shrink-0">
                  <Star size={11} fill="currentColor" />
                  {seller.rating}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-subtle">
          <h3 className="text-sm font-bold text-foreground mb-3">Categories</h3>
          <ul className="flex flex-col gap-0.5">
            {categories.map((cat) => (
              <li key={`cat-${cat}`}>
                <button
                  type="button"
                  data-ocid={`dashboard.category.${cat.toLowerCase().replace(" ", "_")}.tab`}
                  onClick={() => setQuery(cat === "Etc..." ? "" : cat)}
                  className="w-full text-left text-sm text-muted-foreground hover:text-foreground px-2 py-1.5 rounded-lg hover:bg-muted transition-smooth flex items-center justify-between group"
                >
                  <span>{cat}</span>
                  <span className="text-muted-foreground/0 group-hover:text-muted-foreground text-xs transition-colors">
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-subtle">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-foreground">
              Recent Activity
            </h3>
            <span className="text-xs text-accent font-medium">Feed</span>
          </div>
          <div className="flex flex-col gap-3">
            {recentActivity.map((item, ri) => (
              <div
                key={`activity-${item.id}`}
                data-ocid={`dashboard.activity.item.${ri + 1}`}
                className="flex items-center gap-2.5"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.action}
                  className="w-10 h-10 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">
                    {item.action}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Quick Sell Modal */}
      <QuickSellModal
        open={quickSellOpen}
        onClose={() => setQuickSellOpen(false)}
      />
    </div>
  );
}
