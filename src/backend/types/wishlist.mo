import ProductTypes "products";

module {
  public type ProductId = ProductTypes.ProductId;

  public type WishlistItem = {
    productId : ProductId;
    addedAt : Int;
  };

  public type WishlistResult = {
    #ok;
    #err : Text;
  };
};
