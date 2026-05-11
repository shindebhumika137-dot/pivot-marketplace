import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Listing } from "../types";
import { ConditionBadge } from "./ConditionBadge";
import { ImageWithFallback } from "./ImageWithFallback";
import { VerifiedBadge } from "./VerifiedBadge";

interface ProductCardProps {
  listing: Listing;
  index: number;
}

export function ProductCard({ listing, index }: ProductCardProps) {
  return (
    <Link
      to={`/item/${listing.id}`}
      data-ocid={`product.item.${index}`}
      className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-smooth cursor-pointer group border border-border hover:border-accent/30 flex flex-col"
      aria-label={`View ${listing.title}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <ImageWithFallback
          src={listing.image_url}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        {listing.seller_verified && (
          <div className="absolute top-2 right-2">
            <VerifiedBadge size="sm" showLabel={false} />
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2">
          {listing.title}
        </h3>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-base font-bold text-foreground">
            ${listing.price}
          </span>
          <ConditionBadge condition={listing.condition_badge} size="sm" />
        </div>

        {listing.seller_verified && (
          <div className="flex items-center gap-1.5 pt-1 border-t border-border/50">
            <ImageWithFallback
              src={listing.seller_avatar ?? ""}
              alt={listing.seller_name}
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="text-xs text-muted-foreground truncate flex-1 min-w-0">
              {listing.seller_name}
            </span>
            {listing.seller_rating && (
              <span className="flex items-center gap-0.5 text-xs text-amber-500 shrink-0">
                <Star size={10} fill="currentColor" />
                {listing.seller_rating}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
