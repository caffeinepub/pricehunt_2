import ProductTypes "types/products";
import ProductsLib "lib/products";
import WishlistLib "lib/wishlist";
import ProductsApiMixin "mixins/products-api";
import WishlistApiMixin "mixins/wishlist-api";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import AccessControl "mo:caffeineai-authorization/access-control";
import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let products = List.empty<ProductTypes.Product>();
  var nextProductId : Nat = 0;

  let wishlistStore : WishlistLib.WishlistStore = Map.empty<Principal, List.List<WishlistLib.WishlistItem>>();

  // Seed demo products on first deploy
  nextProductId := ProductsLib.seedDemoProducts(products, nextProductId);

  include ProductsApiMixin(products, nextProductId);
  include WishlistApiMixin(accessControlState, wishlistStore);
};
