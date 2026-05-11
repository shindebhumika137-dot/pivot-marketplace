import Debug "mo:core/Debug";
import List "mo:core/List";
import Types "../types/marketplace";

module {
  public type Listing = Types.Listing;
  public type SellerReview = Types.SellerReview;
  public type CreateListingArgs = Types.CreateListingArgs;

  public func seedListings(listings : List.List<Listing>) {
    Debug.todo();
  };

  public func getAll(listings : List.List<Listing>) : [Listing] {
    Debug.todo();
  };

  public func search(listings : List.List<Listing>, query : Text) : [Listing] {
    Debug.todo();
  };

  public func filterByBranch(listings : List.List<Listing>, branch : Text) : [Listing] {
    Debug.todo();
  };

  public func getById(listings : List.List<Listing>, id : Nat) : ?Listing {
    Debug.todo();
  };

  public func create(
    listings : List.List<Listing>,
    state : { var nextId : Nat },
    args : CreateListingArgs,
    sellerName : Text,
    sellerVerified : Bool,
  ) : Nat {
    Debug.todo();
  };
};
