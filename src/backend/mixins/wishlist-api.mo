import Types "../types/wishlist";
import WishlistLib "../lib/wishlist";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";

mixin (
  accessControlState : AccessControl.AccessControlState,
  wishlistStore : WishlistLib.WishlistStore,
) {

  public shared ({ caller }) func addToWishlist(productId : Types.ProductId) : async Types.WishlistResult {
    if (caller.isAnonymous()) {
      return #err("Authentication required");
    };
    WishlistLib.addItem(wishlistStore, caller, productId)
  };

  public shared ({ caller }) func removeFromWishlist(productId : Types.ProductId) : async Types.WishlistResult {
    if (caller.isAnonymous()) {
      return #err("Authentication required");
    };
    WishlistLib.removeItem(wishlistStore, caller, productId)
  };

  public query ({ caller }) func getWishlist() : async [Types.WishlistItem] {
    if (caller.isAnonymous()) {
      return [];
    };
    WishlistLib.getItems(wishlistStore, caller)
  };

  public query ({ caller }) func isInWishlist(productId : Types.ProductId) : async Bool {
    if (caller.isAnonymous()) {
      return false;
    };
    WishlistLib.hasItem(wishlistStore, caller, productId)
  };
};
