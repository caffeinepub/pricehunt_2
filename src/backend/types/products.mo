module {
  public type ProductId = Nat;

  public type AvailabilityStatus = {
    #inStock;
    #outOfStock;
    #limitedStock;
    #unknown;
  };

  public type RetailerPrice = {
    retailerName : Text;
    price : Nat;
    currency : Text;
    productUrl : Text;
    availability : AvailabilityStatus;
  };

  public type Product = {
    id : ProductId;
    name : Text;
    category : Text;
    description : Text;
    imageUrl : Text;
    rating : Float;
    retailerPrices : [RetailerPrice];
  };

  public type SearchResult = {
    id : ProductId;
    name : Text;
    category : Text;
    imageUrl : Text;
    rating : Float;
    retailerPrices : [RetailerPrice];
  };

  public type SearchRequest = {
    searchTerm : Text;
    category : ?Text;
  };
};
