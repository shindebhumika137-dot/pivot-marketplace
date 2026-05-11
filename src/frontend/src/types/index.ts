export type BranchTag = "ENTC" | "AI&ML" | "CSE" | "IT";
export type ConditionBadge = "Sparkling" | "Well-Loved" | "Battle-Scarred";

export interface SellerReview {
  reviewer: string;
  rating: number;
  comment: string;
  avatar?: string;
}

export interface Listing {
  id: number;
  title: string;
  image_url: string;
  images?: string[];
  price: number;
  description: string;
  branch_tag: BranchTag;
  seller_verified: boolean;
  condition_badge: ConditionBadge;
  seller_name: string;
  seller_avatar?: string;
  seller_rating?: number;
  seller_reviews: SellerReview[];
  category?: string;
  created_at?: string;
  sellerId?: string;
}
