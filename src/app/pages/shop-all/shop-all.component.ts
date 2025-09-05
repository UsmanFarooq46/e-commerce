import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ProductFilterComponent, FilterConfig, FilterState } from '../../shared/components/product-filter/product-filter.component';
import { ProductHeroComponent } from '../../shared/components/product-hero/product-hero.component';
import { ProductService, Product } from '../../core/services/product.service';

@Component({
  selector: 'app-shop-all',
  imports: [CommonModule, FormsModule, ProductFilterComponent, ProductHeroComponent],
  templateUrl: './shop-all.component.html',
  styleUrl: './shop-all.component.scss',
  standalone: true
})
export class ShopAllComponent implements OnInit, OnDestroy {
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

  searchTerm: string = '';
  sortBy: string = 'featured';
  products: Product[] = [];
  filteredProducts: Product[] = [];
  
  private subscription = new Subscription();

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.initializeCategories();
    this.loadProducts();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  initializeCategories() {
    this.filterConfig.categories = [
      { id: 'all', name: 'All Products', icon: '🛍️', count: 0 },
      { id: 'hair-care', name: 'Hair Care', icon: '💇‍♀️', count: 0 },
      { id: 'skin-care', name: 'Skin Care', icon: '✨', count: 0 },
      { id: 'makeup', name: 'Makeup', icon: '💄', count: 0 },
      { id: 'fragrance', name: 'Fragrance', icon: '🌸', count: 0 },
      { id: 'tools', name: 'Tools & Accessories', icon: '🔧', count: 0 },
      { id: 'bath-body', name: 'Bath & Body', icon: '🛁', count: 0 }
    ];
  }

  loadProducts() {
    this.subscription.add(
      this.productService.getAllProducts().subscribe(products => {
        this.products = products;
        this.updateCategoryCounts();
        this.initializeBrands();
        this.filterProducts();
      })
    );
  }

  updateCategoryCounts() {
    this.filterConfig.categories.forEach(category => {
      if (category.id === 'all') {
        category.count = this.products.length;
      } else {
        category.count = this.products.filter(p => p.category === category.id).length;
      }
    });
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
    this.subscription.add(
      this.productService.filterProducts({
        category: this.filterState.selectedCategory,
        brand: this.filterState.selectedBrands,
        priceRange: this.filterState.priceRange,
        rating: this.filterState.selectedRating,
        inStock: this.filterState.inStockOnly,
        searchTerm: this.searchTerm
      }).subscribe(filteredProducts => {
        this.filteredProducts = filteredProducts;
        this.filterConfig.productCount = this.filteredProducts.length;
        this.sortProducts();
      })
    );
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

  addToCart(product: Product) {
    console.log('Added to cart:', product.name);
  }

  addToWishlist(product: Product) {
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

  getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
      'hair-care': '💇‍♀️',
      'skin-care': '✨',
      'makeup': '💄',
      'fragrance': '🌸',
      'tools': '🔧',
      'bath-body': '🛁'
    };
    return icons[category] || '🛍️';
  }
}