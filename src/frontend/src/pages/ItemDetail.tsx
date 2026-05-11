import { ConditionBadge } from "@/components/ConditionBadge";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { chatState } from "@/data/mockListings";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Share2,
  Star,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useListings } from "../context/ListingsContext";

// ── Mock comments ────────────────────────────────────────────────────────────
const MOCK_COMMENTS = [
  {
    id: "c1",
    user: "Keiko T.",
    avatar: "https://i.pravatar.cc/150?img=44",
    text: "Is the price negotiable? I can pick up today.",
    time: "2 hours ago",
  },
  {
    id: "c2",
    user: "Felix B.",
    avatar: "https://i.pravatar.cc/150?img=52",
    text: "Does it come with the original packaging?",
    time: "5 hours ago",
  },
  {
    id: "c3",
    user: "Nia F.",
    avatar: "https://i.pravatar.cc/150?img=34",
    text: "Still available? DM'd you on the platform.",
    time: "Yesterday",
  },
];

// ── Star rating helper ────────────────────────────────────────────────────────
function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          strokeWidth={1.5}
          className={
            star <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground"
          }
        />
      ))}
    </span>
  );
}

// ── Branch tag pill ───────────────────────────────────────────────────────────
function BranchPill({ tag }: { tag: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-accent/15 text-accent border border-accent/30">
      {tag}
    </span>
  );
}

// ── Swipeable gallery ─────────────────────────────────────────────────────────
function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [idx, setIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const prev = useCallback(
    () => setIdx((i) => (i === 0 ? images.length - 1 : i - 1)),
    [images.length],
  );
  const next = useCallback(
    () => setIdx((i) => (i === images.length - 1 ? 0 : i + 1)),
    [images.length],
  );

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.changedTouches[0].clientX;
  }
  function handleTouchEnd(e: React.TouchEvent) {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = (touchStartX.current ?? 0) - (touchEndX.current ?? 0);
    if (Math.abs(diff) > 40) {
      if (diff > 0) next();
      else prev();
    }
  }

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-muted select-none"
      data-ocid="item.gallery"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ aspectRatio: "4/3" }}
    >
      <ImageWithFallback
        src={images[idx]}
        alt={`${title} — photo ${idx + 1} of ${images.length}`}
        className="w-full h-full object-cover transition-opacity duration-300"
      />

      {/* Gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.38) 0%, transparent 45%)",
        }}
      />

      {/* Arrows */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            data-ocid="item.gallery.prev"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-smooth shadow-elevated"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            data-ocid="item.gallery.next"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-smooth shadow-elevated"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      {/* Counter */}
      {images.length > 1 && (
        <span
          className="absolute bottom-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-background/70 backdrop-blur-sm text-foreground"
          data-ocid="item.gallery.counter"
        >
          {idx + 1} / {images.length}
        </span>
      )}

      {/* Dot indicators */}
      {images.length > 1 && (
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5"
          data-ocid="item.gallery.dots"
        >
          {images.map((img, i) => (
            <button
              type="button"
              key={`dot-${i}-${img.slice(-8)}`}
              onClick={() => setIdx(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-smooth ${
                i === idx
                  ? "bg-accent scale-125"
                  : "bg-foreground/40 hover:bg-foreground/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Meetup coordination panel ─────────────────────────────────────────────────
function MeetupPanel() {
  const [location, setLocation] = useState("Library, Block C");
  const [time, setTime] = useState("2026-05-12T14:00");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div
      className="rounded-2xl border border-accent/30 bg-accent/5 p-5"
      data-ocid="item.meetup.panel"
    >
      <div className="flex items-center gap-2 mb-4">
        <MapPin size={16} className="text-accent" />
        <span className="font-semibold text-sm text-foreground">
          Safe Meeting Coordination
        </span>
        <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-accent/20 text-accent font-semibold">
          Active Chat
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <label
            htmlFor="meetup-location"
            className="text-xs text-muted-foreground font-medium mb-1 block"
          >
            Suggested Location
          </label>
          <input
            id="meetup-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            data-ocid="item.meetup.location_input"
            className="w-full px-3 py-2 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth"
            placeholder="e.g. Library entrance, Block C"
          />
        </div>
        <div>
          <label
            htmlFor="meetup-time"
            className="text-xs text-muted-foreground font-medium mb-1 block"
          >
            Proposed Time
          </label>
          <input
            id="meetup-time"
            type="datetime-local"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            data-ocid="item.meetup.time_input"
            className="w-full px-3 py-2 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth"
          />
        </div>

        {confirmed ? (
          <div
            className="flex items-center gap-2 text-accent text-sm font-semibold"
            data-ocid="item.meetup.success_state"
          >
            <span>✓</span> Meetup request sent!
          </div>
        ) : (
          <button
            type="button"
            data-ocid="item.meetup.confirm_button"
            onClick={() => setConfirmed(true)}
            className="w-full py-2.5 rounded-xl bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-smooth shadow-subtle"
          >
            Confirm Meetup Proposal
          </button>
        )}
      </div>

      <p className="text-[11px] text-muted-foreground mt-3">
        ⚠️ Always meet in public, well-lit campus areas. Share your meetup with a
        friend.
      </p>
    </div>
  );
}

// ── Community tabs ─────────────────────────────────────────────────────────────
function CommunityTabs({
  reviews,
}: {
  reviews: {
    reviewer: string;
    rating: number;
    comment: string;
    avatar?: string;
  }[];
}) {
  const [tab, setTab] = useState<"comments" | "reviews">("comments");

  return (
    <div data-ocid="item.community.section">
      {/* Tab bar */}
      <div className="flex border-b border-border mb-4">
        <button
          type="button"
          data-ocid="item.community.comments.tab"
          onClick={() => setTab("comments")}
          className={`px-5 py-2.5 text-sm font-semibold transition-smooth border-b-2 -mb-px ${
            tab === "comments"
              ? "border-accent text-accent"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Comments ({MOCK_COMMENTS.length})
        </button>
        <button
          type="button"
          data-ocid="item.community.reviews.tab"
          onClick={() => setTab("reviews")}
          className={`px-5 py-2.5 text-sm font-semibold transition-smooth border-b-2 -mb-px ${
            tab === "reviews"
              ? "border-accent text-accent"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Seller Reviews ({reviews.length})
        </button>
      </div>

      {/* Comments tab */}
      {tab === "comments" && (
        <div className="flex flex-col gap-3" data-ocid="item.comments.list">
          {MOCK_COMMENTS.map((c, i) => (
            <div
              key={c.id}
              className="flex gap-3"
              data-ocid={`item.comments.item.${i + 1}`}
            >
              <img
                src={c.avatar}
                alt={c.user}
                className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-foreground">
                    {c.user}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {c.time}
                  </span>
                </div>
                <p className="text-sm text-foreground/80 break-words">
                  {c.text}
                </p>
              </div>
            </div>
          ))}

          {/* Comment input */}
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              data-ocid="item.community.comment_input"
              placeholder="Add a comment…"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth"
            />
            <button
              type="button"
              data-ocid="item.community.comment_submit"
              className="px-4 py-2 rounded-xl bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-smooth shrink-0"
            >
              Post
            </button>
          </div>
        </div>
      )}

      {/* Reviews tab */}
      {tab === "reviews" && (
        <div className="flex flex-col gap-4" data-ocid="item.reviews.list">
          {reviews.length === 0 && (
            <p
              className="text-sm text-muted-foreground"
              data-ocid="item.reviews.empty_state"
            >
              No reviews yet for this seller.
            </p>
          )}
          {reviews.map((r, i) => (
            <div
              key={`review-${r.reviewer}-${i}`}
              className="flex gap-3"
              data-ocid={`item.reviews.item.${i + 1}`}
            >
              {r.avatar ? (
                <img
                  src={r.avatar}
                  alt={r.reviewer}
                  className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs shrink-0 mt-0.5">
                  {r.reviewer.charAt(0)}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-foreground">
                    {r.reviewer}
                  </span>
                  <StarRating rating={r.rating} size={12} />
                </div>
                <p className="text-sm text-foreground/80 break-words">
                  {r.comment}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main ItemDetail page ───────────────────────────────────────────────────────
export function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isFavorited, setIsFavorited] = useState(false);
  const { listings } = useListings();

  const listing = listings.find((l) => l.id === Number(id));

  // All images: use listing.images if available, else fallback to single image_url
  const images = listing?.images?.length
    ? listing.images
    : listing
      ? [listing.image_url]
      : [];

  // Scroll to top on mount
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll to top when route id changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  // ── 404 state ───────────────────────────────────────────────────────────────
  if (!listing) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4"
        data-ocid="item.error_state"
      >
        <div className="text-6xl">📦</div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Item not found
        </h1>
        <p className="text-muted-foreground text-center max-w-xs">
          This listing may have been removed or the link is incorrect.
        </p>
        <Link
          to="/"
          data-ocid="item.back_to_dashboard.link"
          className="px-5 py-2.5 rounded-xl bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-smooth"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const hasChatState = chatState[listing.id] === true;

  return (
    <div className="min-h-screen bg-background" data-ocid="item.page">
      {/* ── Sticky breadcrumb ──────────────────────────────────────────────── */}
      <div className="sticky top-0 z-20 bg-card/95 backdrop-blur-sm border-b border-border shadow-subtle">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            data-ocid="item.back_button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-0.5 transition-transform duration-200"
            />
            Back
          </button>

          <nav className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
            <Link
              to="/"
              data-ocid="item.breadcrumb.dashboard.link"
              className="hover:text-accent transition-colors"
            >
              Dashboard
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate max-w-[160px]">
              {listing.title}
            </span>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-ocid="item.share_button"
              aria-label="Share listing"
              className="w-8 h-8 rounded-xl flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-smooth"
            >
              <Share2 size={16} />
            </button>
            <button
              type="button"
              data-ocid="item.favorite_button"
              aria-label={
                isFavorited ? "Remove from favorites" : "Add to favorites"
              }
              onClick={() => setIsFavorited((f) => !f)}
              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-smooth ${
                isFavorited
                  ? "text-rose-500 bg-rose-50 dark:bg-rose-950/30"
                  : "text-muted-foreground hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
              }`}
            >
              <Heart size={16} className={isFavorited ? "fill-current" : ""} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Page body ──────────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Desktop: two-column | Mobile: stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ── Left: Gallery ─────────────────────────────────────────────── */}
          <div className="space-y-3">
            <ImageGallery images={images} title={listing.title} />

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div
                className="flex gap-2 overflow-x-auto pb-1"
                data-ocid="item.gallery.thumbnails"
              >
                {images.map((img, i) => (
                  <button
                    type="button"
                    key={`thumb-${i}-${img.slice(-8)}`}
                    aria-label={`View photo ${i + 1}`}
                    className="w-16 h-16 shrink-0 rounded-xl overflow-hidden border-2 border-transparent hover:border-accent transition-smooth"
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`Thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Product info ────────────────────────────────────────── */}
          <div className="flex flex-col gap-5">
            {/* Badges row */}
            <div className="flex flex-wrap gap-2">
              <ConditionBadge condition={listing.condition_badge} size="md" />
              <BranchPill tag={listing.branch_tag} />
              {listing.category && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                  {listing.category}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
              {listing.title}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold text-accent">
                ${listing.price}
              </span>
              <span className="text-sm text-muted-foreground">
                · Fixed price
              </span>
            </div>

            {/* Seller card */}
            <div
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border"
              data-ocid="item.seller.card"
            >
              {listing.seller_avatar ? (
                <img
                  src={listing.seller_avatar}
                  alt={listing.seller_name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-accent/30 shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-muted flex items-center justify-center text-lg font-bold text-muted-foreground shrink-0">
                  {listing.seller_name.charAt(0)}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-foreground truncate">
                    {listing.seller_name}
                  </span>
                  {listing.seller_verified && <VerifiedBadge size="sm" />}
                </div>
                {listing.seller_rating && (
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <StarRating rating={listing.seller_rating} size={12} />
                    <span className="text-xs text-muted-foreground">
                      {listing.seller_rating.toFixed(1)}
                    </span>
                  </div>
                )}
              </div>
              <button
                type="button"
                data-ocid="item.message_seller_button"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-accent-foreground text-xs font-semibold hover:opacity-90 transition-smooth shrink-0"
              >
                <MessageCircle size={13} />
                Message
              </button>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Description
              </h2>
              <p className="text-sm text-foreground/85 leading-relaxed">
                {listing.description}
              </p>
            </div>

            {/* Listed date */}
            {listing.created_at && (
              <p className="text-xs text-muted-foreground">
                Listed on{" "}
                {new Date(listing.created_at).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            )}

            {/* CTA button */}
            <button
              type="button"
              data-ocid="item.buy_button"
              className="w-full py-3.5 rounded-2xl bg-accent text-accent-foreground text-sm font-bold tracking-wide hover:opacity-90 transition-smooth shadow-elevated"
            >
              Request to Buy
            </button>
          </div>
        </div>

        {/* ── Safe Meeting Coordination ────────────────────────────────────── */}
        <div className="mt-8">
          {hasChatState ? (
            <MeetupPanel />
          ) : (
            <div
              className="rounded-2xl border border-border bg-muted/30 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              data-ocid="item.meetup.locked_state"
            >
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-foreground">
                  Safe Meeting Coordination
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Message the seller to arrange a safe campus meetup. Once you
                  start chatting, meetup options will appear here.
                </p>
              </div>
              <button
                type="button"
                data-ocid="item.meetup.message_cta"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-accent-foreground text-xs font-semibold hover:opacity-90 transition-smooth shrink-0"
              >
                <MessageCircle size={13} />
                Start Chat
              </button>
            </div>
          )}
        </div>

        {/* ── Community tabs ───────────────────────────────────────────────── */}
        <div
          className="mt-8 rounded-2xl border border-border bg-card p-5"
          data-ocid="item.community.card"
        >
          <CommunityTabs reviews={listing.seller_reviews} />
        </div>

        {/* Bottom spacing for mobile nav */}
        <div className="h-6" />
      </div>
    </div>
  );
}
