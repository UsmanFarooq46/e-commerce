import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ProductFilterComponent, FilterConfig, FilterState, FilterCategory, FilterBrand } from '../../shared/components/product-filter/product-filter.component';
import { ProductHeroComponent } from '../../shared/components/product-hero/product-hero.component';
import { ProductService, Product } from '../../core/services/product.service';

interface SkinCareProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
}

@Component({
  selector: 'app-skin-care',
  imports: [CommonModule, FormsModule, ProductFilterComponent, ProductHeroComponent],
  templateUrl: './skin-care.component.html',
  styleUrl: './skin-care.component.scss',
  standalone: true
})
export class SkinCareComponent implements OnInit {
  // Filter and sort properties
  filterConfig: FilterConfig = {
    categories: [],
    brands: [],
    priceRange: { min: 0, max: 50000 },
    showSidebar: true,
    productCount: 0
  };
  
  filterState: FilterState = {
    selectedCategory: 'all',
    selectedBrands: [],
    priceRange: { min: 0, max: 50000 },
    selectedRating: 0,
    inStockOnly: false
  };

  // Search and sort
  searchTerm: string = '';
  sortBy: string = 'featured';

  // Product data
  products: SkinCareProduct[] = [];
  filteredProducts: SkinCareProduct[] = [];

  ngOnInit() {
    this.initializeCategories();
    this.initializeProducts();
    this.filterProducts();
  }

  initializeCategories() {
    this.filterConfig.categories = [
      { id: 'all', name: 'All Products', icon: '🛍️', count: 0 },
      { id: 'cleanser', name: 'Cleansers', icon: '🧼', count: 0 },
      { id: 'moisturizer', name: 'Moisturizers', icon: '💧', count: 0 },
      { id: 'serum', name: 'Serums', icon: '✨', count: 0 },
      { id: 'sunscreen', name: 'Sunscreen', icon: '☀️', count: 0 },
      { id: 'mask', name: 'Face Masks', icon: '🎭', count: 0 },
      { id: 'toner', name: 'Toners', icon: '💦', count: 0 },
      { id: 'treatment', name: 'Treatments', icon: '🔬', count: 0 }
    ];
  }

  initializeProducts() {
    this.products = [
      {
        id: '1',
        name: 'Gentle Foaming Cleanser',
        brand: 'Pure Glow',
        price: 4599, // PKR
        originalPrice: 5999,
        image: '/images/skin_care.jpeg',
        category: 'cleanser',
        rating: 4.5,
        reviews: 128,
        description: 'Gentle foaming cleanser that removes dirt and makeup without stripping skin',
        features: ['Gentle formula', 'Suitable for all skin types', 'Dermatologist tested'],
        inStock: true,
        isBestSeller: true
      },
      {
        id: '2',
        name: 'Hyaluronic Acid Serum',
        brand: 'HydraMax',
        price: 7899, // PKR
        image: '/images/skin_care.jpeg',
        category: 'serum',
        rating: 4.7,
        reviews: 95,
        description: 'Intensive hydrating serum with hyaluronic acid for plump, youthful skin',
        features: ['Hyaluronic acid', 'Anti-aging', 'Fast absorption'],
        inStock: true,
        isNew: true
      },
      {
        id: '3',
        name: 'Vitamin C Brightening Cream',
        brand: 'Glow Pro',
        price: 6599, // PKR
        image: '/images/skin_care.jpeg',
        category: 'moisturizer',
        rating: 4.6,
        reviews: 87,
        description: 'Brightening moisturizer with vitamin C for radiant, even-toned skin',
        features: ['Vitamin C', 'Brightening', 'SPF 30'],
        inStock: true
      },
      {
        id: '4',
        name: 'SPF 50 Sunscreen',
        brand: 'Sun Shield',
        price: 3899, // PKR
        image: '/images/skin_care.jpeg',
        category: 'sunscreen',
        rating: 4.4,
        reviews: 156,
        description: 'Broad spectrum sunscreen with SPF 50 for complete sun protection',
        features: ['SPF 50', 'Broad spectrum', 'Water resistant'],
        inStock: true,
        isBestSeller: true
      },
      {
        id: '5',
        name: 'Clay Detox Mask',
        brand: 'Pure Skin',
        price: 5299, // PKR
        image: '/images/skin_care.jpeg',
        category: 'mask',
        rating: 4.3,
        reviews: 73,
        description: 'Purifying clay mask that draws out impurities and tightens pores',
        features: ['Purifying clay', 'Pore tightening', 'Deep cleansing'],
        inStock: true
      },
      {
        id: '6',
        name: 'Hydrating Toner',
        brand: 'Aqua Fresh',
        price: 3299, // PKR
        image: '/images/skin_care.jpeg',
        category: 'toner',
        rating: 4.2,
        reviews: 64,
        description: 'Refreshing toner that balances pH and prepares skin for next steps',
        features: ['pH balancing', 'Hydrating', 'Alcohol-free'],
        inStock: true
      },
      {
        id: '7',
        name: 'Retinol Night Treatment',
        brand: 'Age Defy',
        price: 8999, // PKR
        originalPrice: 11999,
        image: '/images/skin_care.jpeg',
        category: 'treatment',
        rating: 4.8,
        reviews: 112,
        description: 'Powerful retinol treatment for anti-aging and skin renewal',
        features: ['Retinol', 'Anti-aging', 'Night treatment'],
        inStock: true,
        isNew: true
      },
      {
        id: '8',
        name: 'Niacinamide Serum',
        brand: 'Clear Skin',
        price: 4599, // PKR
        image: '/images/skin_care.jpeg',
        category: 'serum',
        rating: 4.5,
        reviews: 89,
        description: 'Oil-controlling serum with niacinamide for clear, balanced skin',
        features: ['Niacinamide', 'Oil control', 'Pore minimizing'],
        inStock: true
      },
      {
        id: '9',
        name: 'Gentle Exfoliating Scrub',
        brand: 'Smooth Touch',
        price: 4199, // PKR
        image: '/images/skin_care.jpeg',
        category: 'cleanser',
        rating: 4.1,
        reviews: 56,
        description: 'Gentle exfoliating scrub with natural particles for smooth skin',
        features: ['Natural exfoliants', 'Gentle formula', 'Smooth skin'],
        inStock: true
      },
      {
        id: '10',
        name: 'Hyaluronic Moisturizer',
        brand: 'HydraMax',
        price: 5999, // PKR
        image: '/images/skin_care.jpeg',
        category: 'moisturizer',
        rating: 4.6,
        reviews: 98,
        description: 'Intensive hydrating moisturizer with hyaluronic acid',
        features: ['Hyaluronic acid', '24h hydration', 'Lightweight'],
        inStock: true
      },
      {
        id: '11',
        name: 'Charcoal Purifying Mask',
        brand: 'Pure Skin',
        price: 4799, // PKR
        image: '/images/skin_care.jpeg',
        category: 'mask',
        rating: 4.4,
        reviews: 67,
        description: 'Activated charcoal mask for deep pore cleansing and detoxification',
        features: ['Activated charcoal', 'Deep cleansing', 'Detoxifying'],
        inStock: true
      },
      {
        id: '12',
        name: 'Peptide Anti-Aging Cream',
        brand: 'Age Defy',
        price: 10999, // PKR
        originalPrice: 13999,
        image: '/images/skin_care.jpeg',
        category: 'treatment',
        rating: 4.7,
        reviews: 134,
        description: 'Advanced anti-aging cream with peptides for firm, youthful skin',
        features: ['Peptides', 'Anti-aging', 'Firming'],
        inStock: true,
        isBestSeller: true
      }
    ];

    // Update category counts
    this.filterConfig.categories.forEach(category => {
      if (category.id === 'all') {
        category.count = this.products.length;
      } else {
        category.count = this.products.filter(p => p.category === category.id).length;
      }
    });

    // Initialize brands
    this.initializeBrands();
  }

  initializeBrands() {
    const brandCounts = this.products.reduce((acc, product) => {
      acc[product.brand] = (acc[product.brand] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    this.filterConfig.brands = Object.entries(brandCounts).map(([name, count]) => ({
      name,
      count
    }));
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product => {
      const matchesCategory = this.filterState.selectedCategory === 'all' || product.category === this.filterState.selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           product.brand.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesBrand = this.filterState.selectedBrands.length === 0 || this.filterState.selectedBrands.includes(product.brand);
      const matchesPrice = product.price >= this.filterState.priceRange.min && product.price <= this.filterState.priceRange.max;
      const matchesRating = product.rating >= this.filterState.selectedRating;
      const matchesStock = !this.filterState.inStockOnly || product.inStock;
      
      return matchesCategory && matchesSearch && matchesBrand && matchesPrice && matchesRating && matchesStock;
    });

    this.filterConfig.productCount = this.filteredProducts.length;
    this.sortProducts();
  }

  sortProducts() {
    switch (this.sortBy) {
      case 'newest':
        this.filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'price-low':
        this.filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        this.filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        this.filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      default: // featured
        this.filteredProducts.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }
  }

  onSearchChange(searchTerm: string) {
    this.searchTerm = searchTerm;
    this.filterProducts();
  }

  onSortChange() {
    this.sortProducts();
  }

  onFilterChange(newFilterState: FilterState) {
    this.filterState = { ...newFilterState };
    this.filterProducts();
  }

  onToggleSidebar() {
    this.filterConfig.showSidebar = !this.filterConfig.showSidebar;
  }

  onClearAllFilters() {
    this.filterState = {
      selectedCategory: 'all',
      selectedBrands: [],
      priceRange: { min: 0, max: 50000 },
      selectedRating: 0,
      inStockOnly: false
    };
    this.searchTerm = '';
    this.filterProducts();
  }

  addToCart(product: SkinCareProduct) {
    // TODO: Implement add to cart functionality
    console.log('Added to cart:', product.name);
  }

  addToWishlist(product: SkinCareProduct) {
    // TODO: Implement add to wishlist functionality
    console.log('Added to wishlist:', product.name);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  }

  getDiscountPercentage(originalPrice: number, currentPrice: number): number {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  }
}