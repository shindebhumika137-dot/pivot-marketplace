import Debug "mo:core/Debug";
import List "mo:core/List";
import Types "../types/marketplace";

mixin (
  listings : List.List<Types.Listing>,
  state : { var nextId : Nat },
) {

  public query func getListings() : async [Types.Listing] {
    Debug.todo();
  };

  public query func searchListings(q : Text) : async [Types.Listing] {
    Debug.todo();
  };

  public query func getListingsByBranch(branch : Text) : async [Types.Listing] {
    Debug.todo();
  };

  public query func getListing(id : Nat) : async ?Types.Listing {
    Debug.todo();
  };

  public func createListing(
    title : Text,
    image_url : Text,
    price : Float,
    description : Text,
    branch_tag : Text,
    condition_badge : Text,
  ) : async Nat {
    Debug.todo();
  };
};
