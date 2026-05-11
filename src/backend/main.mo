import List "mo:core/List";
import Types "types/marketplace";
import MarketplaceMixin "mixins/marketplace-api";

actor {
  let listings = List.empty<Types.Listing>();
  let state = { var nextId : Nat = 1 };

  include MarketplaceMixin(listings, state);
};
