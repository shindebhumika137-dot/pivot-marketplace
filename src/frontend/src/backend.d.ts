import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SellerReview {
    comment: string;
    rating: bigint;
    reviewer: string;
}
export type ListingId = bigint;
export interface Listing {
    id: ListingId;
    title: string;
    image_url: string;
    seller_reviews: Array<SellerReview>;
    description: string;
    condition_badge: string;
    seller_verified: boolean;
    price: number;
    branch_tag: string;
    seller_name: string;
}
export interface backendInterface {
    createListing(title: string, image_url: string, price: number, description: string, branch_tag: string, condition_badge: string): Promise<bigint>;
    getListing(id: bigint): Promise<Listing | null>;
    getListings(): Promise<Array<Listing>>;
    getListingsByBranch(branch: string): Promise<Array<Listing>>;
    searchListings(q: string): Promise<Array<Listing>>;
}
