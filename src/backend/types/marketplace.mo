import CommonTypes "common";

module {
  public type ListingId = CommonTypes.ListingId;

  public type SellerReview = {
    reviewer : Text;
    rating : Nat;
    comment : Text;
  };

  public type Listing = {
    id : ListingId;
    title : Text;
    image_url : Text;
    price : Float;
    description : Text;
    branch_tag : Text;
    seller_verified : Bool;
    condition_badge : Text;
    seller_name : Text;
    seller_reviews : [SellerReview];
  };

  public type CreateListingArgs = {
    title : Text;
    image_url : Text;
    price : Float;
    description : Text;
    branch_tag : Text;
    condition_badge : Text;
  };
};
