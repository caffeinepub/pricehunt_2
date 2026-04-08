import Types "../types/products";
import ProductsLib "../lib/products";
import List "mo:core/List";

mixin (products : List.List<Types.Product>, nextProductId : Nat) {

  public query func searchProducts(request : Types.SearchRequest) : async [Types.SearchResult] {
    ProductsLib.search(products, request)
  };

  public query func getProduct(id : Types.ProductId) : async ?Types.Product {
    ProductsLib.getById(products, id)
  };

  public query func getCategories() : async [Text] {
    ProductsLib.getCategories(products)
  };
};
