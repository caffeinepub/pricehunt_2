import Types "../types/wishlist";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

module {
  public type WishlistItem = Types.WishlistItem;
  public type ProductId = Types.ProductId;
  public type WishlistResult = Types.WishlistResult;
  public type WishlistStore = Map.Map<Principal, List.List<WishlistItem>>;

  public func addItem(
    store : WishlistStore,
    caller : Principal,
    productId : ProductId,
  ) : WishlistResult {
    let userList = switch (store.get(caller)) {
      case (?existing) existing;
      case null {
        let newList = List.empty<WishlistItem>();
        store.add(caller, newList);
        newList
      };
    };
    // Deduplication: skip if already in wishlist
    let alreadyExists = userList.find(func(item : WishlistItem) : Bool {
      item.productId == productId
    });
    switch (alreadyExists) {
      case (?_) #ok;
      case null {
        userList.add({ productId; addedAt = Time.now() });
        #ok
      };
    }
  };

  public func removeItem(
    store : WishlistStore,
    caller : Principal,
    productId : ProductId,
  ) : WishlistResult {
    switch (store.get(caller)) {
      case null #ok;
      case (?userList) {
        let updated = userList.filter(func(item : WishlistItem) : Bool {
          item.productId != productId
        });
        store.add(caller, updated);
        #ok
      };
    }
  };

  public func getItems(
    store : WishlistStore,
    caller : Principal,
  ) : [WishlistItem] {
    switch (store.get(caller)) {
      case null [];
      case (?userList) {
        // Sort by addedAt descending (most recent first)
        userList.sort(func(a : WishlistItem, b : WishlistItem) : { #less; #equal; #greater } {
          if (a.addedAt > b.addedAt) #less
          else if (a.addedAt < b.addedAt) #greater
          else #equal
        }).toArray()
      };
    }
  };

  public func hasItem(
    store : WishlistStore,
    caller : Principal,
    productId : ProductId,
  ) : Bool {
    switch (store.get(caller)) {
      case null false;
      case (?userList) {
        switch (userList.find(func(item : WishlistItem) : Bool { item.productId == productId })) {
          case (?_) true;
          case null false;
        }
      };
    }
  };
};
