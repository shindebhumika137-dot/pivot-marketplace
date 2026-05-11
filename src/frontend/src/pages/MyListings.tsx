import { PlusCircle, ShoppingBag, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { currentUser, useListings } from "../context/ListingsContext";

export function MyListings() {
  const navigate = useNavigate();
  const { listings, removeListing } = useListings();

  const myListings = listings.filter((l) => l.sellerId === currentUser.id);

  return (
    <div className="px-4 md:px-6 py-5" data-ocid="my_listings.page">
      {/* Header row */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">My Listings</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {myListings.length} active listing
            {myListings.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          type="button"
          data-ocid="my_listings.add_button"
          onClick={() => navigate("/sell")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-smooth shadow-subtle"
        >
          <PlusCircle size={15} />
          Add New
        </button>
      </div>

      {/* Empty state */}
      {myListings.length === 0 && (
        <motion.div
          data-ocid="my_listings.empty_state"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <ShoppingBag
              size={28}
              className="text-muted-foreground opacity-50"
            />
          </div>
          <p className="text-base font-semibold text-foreground mb-1">
            No listings yet
          </p>
          <p className="text-sm text-muted-foreground mb-5 max-w-xs">
            Got something to pass on? List it in under 2 minutes.
          </p>
          <button
            type="button"
            data-ocid="my_listings.empty_state.add_button"
            onClick={() => navigate("/sell")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-smooth"
          >
            <PlusCircle size={15} />
            Create First Listing
          </button>
        </motion.div>
      )}

      {/* Listings grid */}
      {myListings.length > 0 && (
        <div
          className="grid grid-cols-2 md:grid-cols-3 gap-3"
          data-ocid="my_listings.list"
        >
          {myListings.map((listing, i) => (
            <motion.div
              key={listing.id}
              data-ocid={`my_listings.item.${i + 1}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.05 }}
              className="relative group"
            >
              <ProductCard listing={listing} index={i + 1} />
              {/* Delete overlay */}
              <button
                type="button"
                data-ocid={`my_listings.delete_button.${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm(`Remove "${listing.title}"?`)) {
                    removeListing(listing.id);
                  }
                }}
                aria-label={`Remove ${listing.title}`}
                className="absolute top-2 left-2 w-7 h-7 rounded-lg bg-destructive/90 text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-smooth shadow-subtle z-10"
              >
                <Trash2 size={13} />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
