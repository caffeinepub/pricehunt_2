import Types "../types/products";
import List "mo:core/List";
import Set "mo:core/Set";
import Array "mo:core/Array";
import Text "mo:core/Text";

module {
  public type Product = Types.Product;
  public type ProductId = Types.ProductId;
  public type SearchRequest = Types.SearchRequest;
  public type SearchResult = Types.SearchResult;
  public type RetailerPrice = Types.RetailerPrice;

  public func search(
    products : List.List<Product>,
    request : SearchRequest,
  ) : [SearchResult] {
    let term = request.searchTerm.toLower();
    let filtered = products.filter(func(p : Product) : Bool {
      let matchesTerm = term == "" or
        p.name.toLower().contains(#text (term)) or
        p.description.toLower().contains(#text (term)) or
        p.category.toLower().contains(#text (term));
      let matchesCategory = switch (request.category) {
        case null true;
        case (?cat) p.category.toLower() == cat.toLower();
      };
      matchesTerm and matchesCategory
    });
    filtered.map<Product, SearchResult>(func(p : Product) : SearchResult {
      {
        id = p.id;
        name = p.name;
        category = p.category;
        imageUrl = p.imageUrl;
        rating = p.rating;
        retailerPrices = p.retailerPrices;
      }
    }).toArray()
  };

  public func getById(
    products : List.List<Product>,
    id : ProductId,
  ) : ?Product {
    products.find(func(p : Product) : Bool { p.id == id })
  };

  public func getCategories(products : List.List<Product>) : [Text] {
    let seen = Set.empty<Text>();
    products.forEach(func(p : Product) {
      seen.add(p.category)
    });
    seen.toArray()
  };

  public func seedDemoProducts(products : List.List<Product>, nextId : Nat) : Nat {
    let demos : [Product] = [
      // Smartphones
      {
        id = nextId + 0;
        name = "Samsung Galaxy S24 Ultra";
        category = "Smartphones";
        description = "Flagship Android smartphone with 200MP camera, S Pen, and Snapdragon 8 Gen 3 processor.";
        imageUrl = "https://placehold.co/400x400?text=Galaxy+S24+Ultra";
        rating = 4.7;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 129999; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 127999; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 132000; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 130500; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #limitedStock },
        ];
      },
      {
        id = nextId + 1;
        name = "Apple iPhone 15 Pro";
        category = "Smartphones";
        description = "Apple's premium smartphone with A17 Pro chip, titanium design, and ProRAW camera system.";
        imageUrl = "https://placehold.co/400x400?text=iPhone+15+Pro";
        rating = 4.8;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 134900; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 132900; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 134900; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 133500; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #inStock },
        ];
      },
      {
        id = nextId + 2;
        name = "OnePlus 12";
        category = "Smartphones";
        description = "Flagship OnePlus phone with Snapdragon 8 Gen 3, Hasselblad camera, and 100W fast charging.";
        imageUrl = "https://placehold.co/400x400?text=OnePlus+12";
        rating = 4.5;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 64999; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 63999; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 65500; currency = "INR"; productUrl = "https://croma.com"; availability = #limitedStock },
          { retailerName = "Snapdeal"; price = 62500; currency = "INR"; productUrl = "https://snapdeal.com"; availability = #inStock },
        ];
      },
      {
        id = nextId + 3;
        name = "Redmi Note 13 Pro+";
        category = "Smartphones";
        description = "Mid-range powerhouse with 200MP OIS camera, 120W turbo charging, and IP68 rating.";
        imageUrl = "https://placehold.co/400x400?text=Redmi+Note+13+Pro";
        rating = 4.4;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 31999; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 30999; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Meesho"; price = 29500; currency = "INR"; productUrl = "https://meesho.com"; availability = #inStock },
          { retailerName = "Snapdeal"; price = 30500; currency = "INR"; productUrl = "https://snapdeal.com"; availability = #inStock },
        ];
      },
      {
        id = nextId + 4;
        name = "Realme Narzo 60 Pro";
        category = "Smartphones";
        description = "Budget flagship with 100MP Sony camera, MediaTek Dimensity 7050 and 67W charging.";
        imageUrl = "https://placehold.co/400x400?text=Realme+Narzo+60+Pro";
        rating = 4.2;
        retailerPrices = [
          { retailerName = "Flipkart"; price = 24999; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Amazon.in"; price = 25499; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Meesho"; price = 23999; currency = "INR"; productUrl = "https://meesho.com"; availability = #inStock },
        ];
      },
      // Laptops
      {
        id = nextId + 5;
        name = "Apple MacBook Air M3";
        category = "Laptops";
        description = "Ultra-thin laptop with Apple M3 chip, 18-hour battery, Liquid Retina display, and fanless design.";
        imageUrl = "https://placehold.co/400x400?text=MacBook+Air+M3";
        rating = 4.8;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 114900; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 112900; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 114900; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 113500; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #inStock },
        ];
      },
      {
        id = nextId + 6;
        name = "Dell XPS 15";
        category = "Laptops";
        description = "Premium Windows laptop with Intel Core i7, NVIDIA RTX 4060, 4K OLED display and 64GB RAM.";
        imageUrl = "https://placehold.co/400x400?text=Dell+XPS+15";
        rating = 4.6;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 189990; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 185000; currency = "INR"; productUrl = "https://flipkart.com"; availability = #limitedStock },
          { retailerName = "Croma"; price = 192000; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 188000; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #inStock },
        ];
      },
      {
        id = nextId + 7;
        name = "Lenovo IdeaPad Slim 5";
        category = "Laptops";
        description = "Everyday laptop with AMD Ryzen 5 7530U, 16GB RAM, 512GB SSD, and 15.6 inch FHD display.";
        imageUrl = "https://placehold.co/400x400?text=Lenovo+IdeaPad+Slim+5";
        rating = 4.3;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 54990; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 52990; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 55999; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Snapdeal"; price = 51500; currency = "INR"; productUrl = "https://snapdeal.com"; availability = #inStock },
        ];
      },
      {
        id = nextId + 8;
        name = "ASUS ROG Strix G16";
        category = "Laptops";
        description = "Gaming laptop with Intel Core i9, RTX 4070, 240Hz QHD display, and ROG Nebula cooling.";
        imageUrl = "https://placehold.co/400x400?text=ASUS+ROG+G16";
        rating = 4.5;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 159990; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 154990; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 160000; currency = "INR"; productUrl = "https://croma.com"; availability = #limitedStock },
          { retailerName = "Reliance Digital"; price = 157000; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #inStock },
        ];
      },
      // Electronics
      {
        id = nextId + 9;
        name = "Sony WH-1000XM5 Headphones";
        category = "Electronics";
        description = "Industry-leading noise cancelling wireless headphones with 30-hour battery and Hi-Res audio.";
        imageUrl = "https://placehold.co/400x400?text=Sony+WH1000XM5";
        rating = 4.7;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 29990; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 28990; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 30990; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 29500; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #inStock },
        ];
      },
      {
        id = nextId + 10;
        name = "Samsung 65\" QLED 4K Smart TV";
        category = "Electronics";
        description = "65 inch 4K QLED TV with Quantum Processor, Dolby Atmos, and Tizen Smart TV OS.";
        imageUrl = "https://placehold.co/400x400?text=Samsung+QLED+65";
        rating = 4.5;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 119990; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 115990; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 121000; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 118000; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #limitedStock },
        ];
      },
      {
        id = nextId + 11;
        name = "boAt Airdopes 141";
        category = "Electronics";
        description = "True wireless earbuds with ENx tech, 42H total playback, and BEAST mode for gaming.";
        imageUrl = "https://placehold.co/400x400?text=boAt+Airdopes+141";
        rating = 4.1;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 1299; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 1199; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Meesho"; price = 1099; currency = "INR"; productUrl = "https://meesho.com"; availability = #inStock },
          { retailerName = "Snapdeal"; price = 1149; currency = "INR"; productUrl = "https://snapdeal.com"; availability = #inStock },
        ];
      },
      // Appliances
      {
        id = nextId + 12;
        name = "LG 1.5 Ton 5 Star Inverter AC";
        category = "Appliances";
        description = "Energy-efficient 1.5 ton split AC with Dual Inverter compressor, 6-in-1 convertible modes.";
        imageUrl = "https://placehold.co/400x400?text=LG+Inverter+AC";
        rating = 4.4;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 45990; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 43990; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 46500; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 44990; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #inStock },
        ];
      },
      {
        id = nextId + 13;
        name = "Samsung 253L 3 Star Double Door Refrigerator";
        category = "Appliances";
        description = "Frost-free double door fridge with Digital Inverter, All-Around Cooling, and Convertible 5-in-1.";
        imageUrl = "https://placehold.co/400x400?text=Samsung+Fridge+253L";
        rating = 4.3;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 28990; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 27490; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 29500; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 28200; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #limitedStock },
        ];
      },
      {
        id = nextId + 14;
        name = "IFB 7 Kg 5 Star Fully Automatic Front Load Washing Machine";
        category = "Appliances";
        description = "Energy-efficient washing machine with 10 wash programs, In-built heater, and Crescent Moon Drum.";
        imageUrl = "https://placehold.co/400x400?text=IFB+Washing+Machine";
        rating = 4.2;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 35990; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 34490; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 36500; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Reliance Digital"; price = 35200; currency = "INR"; productUrl = "https://reliancedigital.in"; availability = #inStock },
        ];
      },
      {
        id = nextId + 15;
        name = "Philips Air Fryer HD9252";
        category = "Appliances";
        description = "Rapid Air Technology air fryer, 1400W, 2.5L capacity, with up to 90% less fat cooking.";
        imageUrl = "https://placehold.co/400x400?text=Philips+Air+Fryer";
        rating = 4.4;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 6995; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 6499; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Snapdeal"; price = 6199; currency = "INR"; productUrl = "https://snapdeal.com"; availability = #inStock },
          { retailerName = "Meesho"; price = 5999; currency = "INR"; productUrl = "https://meesho.com"; availability = #inStock },
        ];
      },
      // Fashion
      {
        id = nextId + 16;
        name = "Levi's 511 Slim Fit Jeans";
        category = "Fashion";
        description = "Classic slim-fit jeans in stretch denim for all-day comfort. Available in multiple washes.";
        imageUrl = "https://placehold.co/400x400?text=Levis+511+Jeans";
        rating = 4.3;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 3499; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 3199; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Myntra"; price = 2999; currency = "INR"; productUrl = "https://myntra.com"; availability = #inStock },
          { retailerName = "Meesho"; price = 2799; currency = "INR"; productUrl = "https://meesho.com"; availability = #inStock },
        ];
      },
      {
        id = nextId + 17;
        name = "Nike Air Max 270";
        category = "Fashion";
        description = "Iconic Nike Air Max sneakers with large air unit heel and mesh upper for breathability.";
        imageUrl = "https://placehold.co/400x400?text=Nike+Air+Max+270";
        rating = 4.5;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 12995; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 11995; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Myntra"; price = 11499; currency = "INR"; productUrl = "https://myntra.com"; availability = #inStock },
          { retailerName = "Snapdeal"; price = 10999; currency = "INR"; productUrl = "https://snapdeal.com"; availability = #limitedStock },
        ];
      },
      {
        id = nextId + 18;
        name = "Allen Solly Formal Shirt";
        category = "Fashion";
        description = "Men's regular-fit formal cotton shirt in solid colours, perfect for office and occasions.";
        imageUrl = "https://placehold.co/400x400?text=Allen+Solly+Shirt";
        rating = 4.1;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 1299; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 1199; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Myntra"; price = 1099; currency = "INR"; productUrl = "https://myntra.com"; availability = #inStock },
          { retailerName = "Meesho"; price = 999; currency = "INR"; productUrl = "https://meesho.com"; availability = #inStock },
        ];
      },
      {
        id = nextId + 19;
        name = "Puma Women's Running Shoes";
        category = "Fashion";
        description = "Lightweight women's running shoes with SOFTFOAM+ sockliner, mesh upper, and rubber outsole.";
        imageUrl = "https://placehold.co/400x400?text=Puma+Womens+Running";
        rating = 4.2;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 3499; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 3299; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Myntra"; price = 2999; currency = "INR"; productUrl = "https://myntra.com"; availability = #inStock },
          { retailerName = "Meesho"; price = 2799; currency = "INR"; productUrl = "https://meesho.com"; availability = #inStock },
        ];
      },
      {
        id = nextId + 20;
        name = "HP DeskJet 2331 All-in-One Printer";
        category = "Electronics";
        description = "Multi-function printer with print, scan, and copy features. USB connectivity, 1200 dpi resolution.";
        imageUrl = "https://placehold.co/400x400?text=HP+DeskJet+2331";
        rating = 4.0;
        retailerPrices = [
          { retailerName = "Amazon.in"; price = 5499; currency = "INR"; productUrl = "https://amazon.in"; availability = #inStock },
          { retailerName = "Flipkart"; price = 5199; currency = "INR"; productUrl = "https://flipkart.com"; availability = #inStock },
          { retailerName = "Croma"; price = 5699; currency = "INR"; productUrl = "https://croma.com"; availability = #inStock },
          { retailerName = "Snapdeal"; price = 4999; currency = "INR"; productUrl = "https://snapdeal.com"; availability = #inStock },
        ];
      },
    ];

    for (p in demos.values()) {
      products.add(p)
    };
    nextId + demos.size()
  };
};
