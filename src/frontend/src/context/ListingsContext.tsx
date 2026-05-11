import { type ReactNode, createContext, useContext, useState } from "react";
import { mockListings } from "../data/mockListings";
import type { BranchTag, ConditionBadge, Listing } from "../types";

export interface CurrentUser {
  id: string;
  name: string;
  avatar: string;
  branch: BranchTag;
  isVerified: boolean;
}

export const currentUser: CurrentUser = {
  id: "user-001",
  name: "Alex Chen",
  avatar: "https://i.pravatar.cc/150?img=1",
  branch: "ENTC",
  isVerified: true,
};

export interface NewListingInput {
  title: string;
  description: string;
  price: number;
  branch_tag: BranchTag;
  condition_badge: ConditionBadge;
  isbn?: string;
  image_url?: string;
}

interface ListingsContextValue {
  listings: Listing[];
  addListing: (input: NewListingInput) => Listing;
  removeListing: (id: number) => void;
  updateListing: (id: number, updates: Partial<Listing>) => void;
}

const ListingsContext = createContext<ListingsContextValue | null>(null);

export function ListingsProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(() => [...mockListings]);

  function addListing(input: NewListingInput): Listing {
    const newListing: Listing = {
      id: Date.now(),
      title: input.title,
      image_url:
        input.image_url ||
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80",
      images: [
        input.image_url ||
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80",
      ],
      price: input.price,
      description: input.description,
      branch_tag: input.branch_tag,
      seller_verified: true,
      condition_badge: input.condition_badge,
      seller_name: currentUser.name,
      seller_avatar: currentUser.avatar,
      seller_rating: 5.0,
      category: "Textbooks",
      created_at: new Date().toISOString().split("T")[0],
      seller_reviews: [],
      sellerId: currentUser.id,
    };
    setListings((prev) => [newListing, ...prev]);
    return newListing;
  }

  function removeListing(id: number) {
    setListings((prev) => prev.filter((l) => l.id !== id));
  }

  function updateListing(id: number, updates: Partial<Listing>) {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    );
  }

  return (
    <ListingsContext.Provider
      value={{ listings, addListing, removeListing, updateListing }}
    >
      {children}
    </ListingsContext.Provider>
  );
}

export function useListings(): ListingsContextValue {
  const ctx = useContext(ListingsContext);
  if (!ctx) throw new Error("useListings must be used within ListingsProvider");
  return ctx;
}
