import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  subcategory: string;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$ = this.productsSubject.asObservable();

  constructor() {
    this.initializeProducts();
  }

  private initializeProducts(): void {
    const allProducts: Product[] = [
      // Hair Care Products
      {
        id: 'hc1',
        name: 'Hydrating Shampoo',
        brand: 'Hair Luxe',
        price: 4599,
        originalPrice: 5999,
        image: '/images/hair_care.jpeg',
        category: 'hair-care',
        subcategory: 'shampoo',
        rating: 4.5,
        reviews: 128,
        description: 'Moisturizing shampoo for dry and damaged hair',
        features: ['Hydrating', 'Sulfate-free', 'Color-safe'],
        inStock: true,
        isBestSeller: true
      },
      {
        id: 'hc2',
        name: 'Repair Conditioner',
        brand: 'Hair Luxe',
        price: 5299,
        image: '/images/hair_care.jpeg',
        category: 'hair-care',
        subcategory: 'conditioner',
        rating: 4.6,
        reviews: 95,
        description: 'Deep conditioning treatment for damaged hair',
        features: ['Repair formula', 'Keratin enriched', 'Heat protection'],
        inStock: true,
        isNew: true
      },
      {
        id: 'hc3',
        name: 'Hair Oil Treatment',
        brand: 'Natural Glow',
        price: 8699,
        image: '/images/hair_care.jpeg',
        category: 'hair-care',
        subcategory: 'treatment',
        rating: 4.8,
        reviews: 134,
        description: 'Nourishing hair oil with argan and coconut oils',
        features: ['100% natural oils', 'Deep nourishment', 'Shine enhancement'],
        inStock: true,
        isNew: true
      },
      {
        id: 'hc4',
        name: 'Volume Shampoo',
        brand: 'Hair Pro',
        price: 5999,
        image: '/images/hair_care.jpeg',
        category: 'hair-care',
        subcategory: 'shampoo',
        rating: 4.4,
        reviews: 78,
        description: 'Adds volume and body to fine, limp hair',
        features: ['Volume boosting', 'Gentle formula', 'Daily use'],
        inStock: true
      },
      {
        id: 'hc5',
        name: 'Leave-in Conditioner',
        brand: 'Smooth Care',
        price: 5099,
        image: '/images/hair_care.jpeg',
        category: 'hair-care',
        subcategory: 'conditioner',
        rating: 4.6,
        reviews: 92,
        description: 'Lightweight leave-in conditioner for smooth, manageable hair',
        features: ['Detangling', 'Frizz control', 'UV protection'],
        inStock: true
      },
      {
        id: 'hc6',
        name: 'Hair Mask',
        brand: 'Hair Luxe',
        price: 6999,
        image: '/images/hair_care.jpeg',
        category: 'hair-care',
        subcategory: 'treatment',
        rating: 4.7,
        reviews: 156,
        description: 'Intensive hair mask for deep conditioning and repair',
        features: ['Deep conditioning', 'Repair formula', 'Weekly treatment'],
        inStock: true
      },
      {
        id: 'hc7',
        name: 'Heat Protectant Spray',
        brand: 'Style Pro',
        price: 3899,
        image: '/images/hair_care.jpeg',
        category: 'hair-care',
        subcategory: 'styling',
        rating: 4.3,
        reviews: 89,
        description: 'Heat protectant spray for styling tools',
        features: ['Heat protection', 'UV protection', 'Lightweight'],
        inStock: true
      },
      {
        id: 'hc8',
        name: 'Hair Brush Set',
        brand: 'Style Pro',
        price: 4599,
        image: '/images/hair_care.jpeg',
        category: 'hair-care',
        subcategory: 'tools',
        rating: 4.5,
        reviews: 67,
        description: 'Professional hair brush set for all hair types',
        features: ['Professional quality', 'Multiple sizes', 'Gentle bristles'],
        inStock: true
      },

      // Skin Care Products
      {
        id: 'sc1',
        name: 'Gentle Foaming Cleanser',
        brand: 'Pure Glow',
        price: 4599,
        originalPrice: 5999,
        image: '/images/skin_care.jpeg',
        category: 'skin-care',
        subcategory: 'cleanser',
        rating: 4.5,
        reviews: 128,
        description: 'Gentle foaming cleanser that removes dirt and makeup without stripping skin',
        features: ['Gentle formula', 'Suitable for all skin types', 'Dermatologist tested'],
        inStock: true,
        isBestSeller: true
      },
      {
        id: 'sc2',
        name: 'Hyaluronic Acid Serum',
        brand: 'HydraMax',
        price: 7899,
        image: '/images/skin_care.jpeg',
        category: 'skin-care',
        subcategory: 'serum',
        rating: 4.7,
        reviews: 95,
        description: 'Intensive hydrating serum with hyaluronic acid for plump, youthful skin',
        features: ['Hyaluronic acid', 'Anti-aging', 'Fast absorption'],
        inStock: true,
        isNew: true
      },
      {
        id: 'sc3',
        name: 'Vitamin C Brightening Cream',
        brand: 'Glow Pro',
        price: 6599,
        image: '/images/skin_care.jpeg',
        category: 'skin-care',
        subcategory: 'moisturizer',
        rating: 4.6,
        reviews: 87,
        description: 'Brightening moisturizer with vitamin C for radiant, even-toned skin',
        features: ['Vitamin C', 'Brightening', 'SPF 30'],
        inStock: true
      },
      {
        id: 'sc4',
        name: 'SPF 50 Sunscreen',
        brand: 'Sun Shield',
        price: 3899,
        image: '/images/skin_care.jpeg',
        category: 'skin-care',
        subcategory: 'sunscreen',
        rating: 4.4,
        reviews: 156,
        description: 'Broad spectrum sunscreen with SPF 50 for complete sun protection',
        features: ['SPF 50', 'Broad spectrum', 'Water resistant'],
        inStock: true,
        isBestSeller: true
      },
      {
        id: 'sc5',
        name: 'Clay Detox Mask',
        brand: 'Pure Skin',
        price: 5299,
        image: '/images/skin_care.jpeg',
        category: 'skin-care',
        subcategory: 'mask',
        rating: 4.3,
        reviews: 73,
        description: 'Purifying clay mask that draws out impurities and tightens pores',
        features: ['Purifying clay', 'Pore tightening', 'Deep cleansing'],
        inStock: true
      },
      {
        id: 'sc6',
        name: 'Hydrating Toner',
        brand: 'Aqua Fresh',
        price: 3299,
        image: '/images/skin_care.jpeg',
        category: 'skin-care',
        subcategory: 'toner',
        rating: 4.2,
        reviews: 64,
        description: 'Refreshing toner that balances pH and prepares skin for next steps',
        features: ['pH balancing', 'Hydrating', 'Alcohol-free'],
        inStock: true
      },
      {
        id: 'sc7',
        name: 'Retinol Night Treatment',
        brand: 'Age Defy',
        price: 8999,
        originalPrice: 11999,
        image: '/images/skin_care.jpeg',
        category: 'skin-care',
        subcategory: 'treatment',
        rating: 4.8,
        reviews: 112,
        description: 'Powerful retinol treatment for anti-aging and skin renewal',
        features: ['Retinol', 'Anti-aging', 'Night treatment'],
        inStock: true,
        isNew: true
      },
      {
        id: 'sc8',
        name: 'Niacinamide Serum',
        brand: 'Clear Skin',
        price: 4599,
        image: '/images/skin_care.jpeg',
        category: 'skin-care',
        subcategory: 'serum',
        rating: 4.5,
        reviews: 89,
        description: 'Oil-controlling serum with niacinamide for clear, balanced skin',
        features: ['Niacinamide', 'Oil control', 'Pore minimizing'],
        inStock: true
      },

      // Makeup Products
      {
        id: 'mk1',
        name: 'Foundation Stick',
        brand: 'Glow Makeup',
        price: 6999,
        image: '/images/makeup.jpeg',
        category: 'makeup',
        subcategory: 'foundation',
        rating: 4.3,
        reviews: 89,
        description: 'Full coverage foundation stick for flawless complexion',
        features: ['Full coverage', 'Long-lasting', 'Easy application'],
        inStock: true,
        isNew: true
      },
      {
        id: 'mk2',
        name: 'Lipstick Set',
        brand: 'Color Pop',
        price: 4599,
        image: '/images/makeup.jpeg',
        category: 'makeup',
        subcategory: 'lipstick',
        rating: 4.5,
        reviews: 67,
        description: 'Set of 3 matte lipsticks in trending shades',
        features: ['Matte finish', 'Long-wear', 'Trending shades'],
        inStock: true
      },
      {
        id: 'mk3',
        name: 'Eyeshadow Palette',
        brand: 'Glow Makeup',
        price: 8999,
        originalPrice: 11999,
        image: '/images/makeup.jpeg',
        category: 'makeup',
        subcategory: 'eyeshadow',
        rating: 4.7,
        reviews: 112,
        description: '12-shade eyeshadow palette with matte and shimmer finishes',
        features: ['12 shades', 'Matte & shimmer', 'Highly pigmented'],
        inStock: true,
        isBestSeller: true
      },
      {
        id: 'mk4',
        name: 'Mascara',
        brand: 'Lash Pro',
        price: 3299,
        image: '/images/makeup.jpeg',
        category: 'makeup',
        subcategory: 'mascara',
        rating: 4.4,
        reviews: 78,
        description: 'Volumizing mascara for dramatic lashes',
        features: ['Volumizing', 'Long-lasting', 'Waterproof'],
        inStock: true
      },
      {
        id: 'mk5',
        name: 'Concealer',
        brand: 'Glow Makeup',
        price: 3899,
        image: '/images/makeup.jpeg',
        category: 'makeup',
        subcategory: 'concealer',
        rating: 4.6,
        reviews: 95,
        description: 'Full coverage concealer for blemishes and dark circles',
        features: ['Full coverage', 'Long-wear', 'Creamy texture'],
        inStock: true
      },

      // Fragrance Products
      {
        id: 'fr1',
        name: 'Floral Perfume',
        brand: 'Scent Luxe',
        price: 12999,
        image: '/images/fragerance.jpeg',
        category: 'fragrance',
        subcategory: 'perfume',
        rating: 4.6,
        reviews: 145,
        description: 'Elegant floral fragrance with notes of rose and jasmine',
        features: ['Floral notes', 'Long-lasting', 'Elegant packaging'],
        inStock: true,
        isNew: true
      },
      {
        id: 'fr2',
        name: 'Cologne Spray',
        brand: 'Scent Luxe',
        price: 10999,
        image: '/images/fragerance.jpeg',
        category: 'fragrance',
        subcategory: 'cologne',
        rating: 4.4,
        reviews: 98,
        description: 'Fresh and masculine cologne with citrus and woody notes',
        features: ['Citrus notes', 'Woody base', 'Fresh scent'],
        inStock: true
      },
      {
        id: 'fr3',
        name: 'Body Mist',
        brand: 'Scent Luxe',
        price: 5999,
        image: '/images/fragerance.jpeg',
        category: 'fragrance',
        subcategory: 'body-mist',
        rating: 4.3,
        reviews: 67,
        description: 'Light and refreshing body mist for daily wear',
        features: ['Light scent', 'Refreshing', 'Daily wear'],
        inStock: true
      },

      // Tools & Accessories
      {
        id: 'tl1',
        name: 'Hair Dryer',
        brand: 'Style Pro',
        price: 15999,
        image: '/images/hair_care.jpeg',
        category: 'tools',
        subcategory: 'hair-tools',
        rating: 4.5,
        reviews: 78,
        description: 'Professional hair dryer with ionic technology',
        features: ['Ionic technology', 'Multiple heat settings', 'Professional grade'],
        inStock: true
      },
      {
        id: 'tl2',
        name: 'Makeup Brush Set',
        brand: 'Beauty Tools',
        price: 6999,
        image: '/images/makeup.jpeg',
        category: 'tools',
        subcategory: 'makeup-tools',
        rating: 4.6,
        reviews: 134,
        description: 'Complete set of professional makeup brushes',
        features: ['Professional quality', 'Soft bristles', 'Complete set'],
        inStock: true,
        isBestSeller: true
      },
      {
        id: 'tl3',
        name: 'Hair Straightener',
        brand: 'Style Pro',
        price: 12999,
        image: '/images/hair_care.jpeg',
        category: 'tools',
        subcategory: 'hair-tools',
        rating: 4.4,
        reviews: 89,
        description: 'Ceramic hair straightener for smooth, sleek hair',
        features: ['Ceramic plates', 'Adjustable temperature', 'Fast heat-up'],
        inStock: true
      },

      // Bath & Body Products
      {
        id: 'bb1',
        name: 'Body Lotion',
        brand: 'Smooth Care',
        price: 3299,
        image: '/images/skin_care.jpeg',
        category: 'bath-body',
        subcategory: 'lotion',
        rating: 4.3,
        reviews: 89,
        description: 'Nourishing body lotion with shea butter and vitamin E',
        features: ['Shea butter', 'Vitamin E', '24h hydration'],
        inStock: true
      },
      {
        id: 'bb2',
        name: 'Shower Gel',
        brand: 'Pure Glow',
        price: 2599,
        image: '/images/skin_care.jpeg',
        category: 'bath-body',
        subcategory: 'shower-gel',
        rating: 4.2,
        reviews: 67,
        description: 'Refreshing shower gel with natural extracts',
        features: ['Natural extracts', 'Refreshing scent', 'Gentle formula'],
        inStock: true
      },
      {
        id: 'bb3',
        name: 'Body Scrub',
        brand: 'Smooth Care',
        price: 4599,
        image: '/images/skin_care.jpeg',
        category: 'bath-body',
        subcategory: 'scrub',
        rating: 4.5,
        reviews: 56,
        description: 'Exfoliating body scrub for smooth, soft skin',
        features: ['Exfoliating', 'Natural ingredients', 'Smooth skin'],
        inStock: true
      }
    ];

    this.productsSubject.next(allProducts);
  }

  // Get all products
  getAllProducts(): Observable<Product[]> {
    return this.products$;
  }

  // Get products by category
  getProductsByCategory(category: string): Observable<Product[]> {
    return new Observable(observer => {
      this.products$.subscribe(products => {
        const filteredProducts = category === 'all' 
          ? products 
          : products.filter(product => product.category === category);
        observer.next(filteredProducts);
      });
    });
  }

  // Get products by multiple categories
  getProductsByCategories(categories: string[]): Observable<Product[]> {
    return new Observable(observer => {
      this.products$.subscribe(products => {
        const filteredProducts = products.filter(product => 
          categories.includes(product.category)
        );
        observer.next(filteredProducts);
      });
    });
  }

  // Get product by ID
  getProductById(id: string): Observable<Product | undefined> {
    return new Observable(observer => {
      this.products$.subscribe(products => {
        const product = products.find(p => p.id === id);
        observer.next(product);
      });
    });
  }

  // Get all unique brands
  getBrands(): Observable<string[]> {
    return new Observable(observer => {
      this.products$.subscribe(products => {
        const brands = [...new Set(products.map(p => p.brand))];
        observer.next(brands);
      });
    });
  }

  // Get all unique categories
  getCategories(): Observable<string[]> {
    return new Observable(observer => {
      this.products$.subscribe(products => {
        const categories = [...new Set(products.map(p => p.category))];
        observer.next(categories);
      });
    });
  }

  // Search products
  searchProducts(query: string): Observable<Product[]> {
    return new Observable(observer => {
      this.products$.subscribe(products => {
        const filteredProducts = products.filter(product =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.brand.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase()) ||
          product.subcategory.toLowerCase().includes(query.toLowerCase())
        );
        observer.next(filteredProducts);
      });
    });
  }

  // Filter products
  filterProducts(filters: {
    category?: string;
    brand?: string[];
    priceRange?: { min: number; max: number };
    rating?: number;
    inStock?: boolean;
    searchTerm?: string;
  }): Observable<Product[]> {
    return new Observable(observer => {
      this.products$.subscribe(products => {
        let filteredProducts = products;

        if (filters.category && filters.category !== 'all') {
          filteredProducts = filteredProducts.filter(p => p.category === filters.category);
        }

        if (filters.brand && filters.brand.length > 0) {
          filteredProducts = filteredProducts.filter(p => filters.brand!.includes(p.brand));
        }

        if (filters.priceRange) {
          filteredProducts = filteredProducts.filter(p => 
            p.price >= filters.priceRange!.min && p.price <= filters.priceRange!.max
          );
        }

        if (filters.rating) {
          filteredProducts = filteredProducts.filter(p => p.rating >= filters.rating!);
        }

        if (filters.inStock) {
          filteredProducts = filteredProducts.filter(p => p.inStock);
        }

        if (filters.searchTerm) {
          const query = filters.searchTerm.toLowerCase();
          filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.subcategory.toLowerCase().includes(query)
          );
        }

        observer.next(filteredProducts);
      });
    });
  }
}
