import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ProductFilterComponent, FilterConfig, FilterState, FilterCategory, FilterBrand } from '../../shared/components/product-filter/product-filter.component';
import { ProductHeroComponent } from '../../shared/components/product-hero/product-hero.component';
import { ProductService, Product } from '../../core/services/product.service';

// Using Product interface from the service

@Component({
  selector: 'app-hair-care',
  imports: [CommonModule, FormsModule, ProductFilterComponent,ProductHeroComponent],
  templateUrl: './hair-care.component.html',
  styleUrl: './hair-care.component.scss',
  standalone: true
})
export class HairCareComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm = '';
  sortBy = 'featured';
  private subscription = new Subscription();

  constructor(private productService: ProductService) {}
  
  // Filter configuration for shared component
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

  ngOnInit() {
    this.initializeCategories();
    this.loadProducts();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  loadProducts(): void {
    this.subscription.add(
      this.productService.getProductsByCategory('hair-care').subscribe(products => {
        this.products = products;
        this.updateCategoryCounts();
        this.initializeBrands();
        this.filterProducts();
      })
    );
  }

  initializeCategories(): void {
    this.filterConfig.categories = [
      { id: 'all', name: 'All Products', icon: '🛍️', count: 0 },
      { id: 'shampoo', name: 'Shampoos', icon: '🧴', count: 0 },
      { id: 'conditioner', name: 'Conditioners', icon: '💧', count: 0 },
      { id: 'treatment', name: 'Treatments', icon: '✨', count: 0 },
      { id: 'styling', name: 'Styling', icon: '💇‍♀️', count: 0 },
      { id: 'tools', name: 'Tools & Accessories', icon: '🔧', count: 0 }
    ];
  }

  updateCategoryCounts(): void {
    this.filterConfig.categories.forEach(category => {
      if (category.id === 'all') {
        category.count = this.products.length;
      } else {
        category.count = this.products.filter(p => p.subcategory === category.id).length;
      }
    });
  }

  initializeBrands(): void {
    const brandCounts = this.products.reduce((acc, product) => {
      acc[product.brand] = (acc[product.brand] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    this.filterConfig.brands = Object.entries(brandCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  filterProducts(): void {
    // First get all hair-care products
    this.subscription.add(
      this.productService.getProductsByCategory('hair-care').subscribe(allHairCareProducts => {
        let filteredProducts = allHairCareProducts;

        if (this.filterState.selectedCategory !== 'all') {
          filteredProducts = filteredProducts.filter(p => p.subcategory === this.filterState.selectedCategory);
        }

        filteredProducts = filteredProducts.filter(product => {
          const matchesBrand = this.filterState.selectedBrands.length === 0 || 
                              this.filterState.selectedBrands.includes(product.brand);
          const matchesPrice = product.price >= this.filterState.priceRange.min && 
                              product.price <= this.filterState.priceRange.max;
          const matchesRating = product.rating >= this.filterState.selectedRating;
          const matchesStock = !this.filterState.inStockOnly || product.inStock;
          const matchesSearch = this.searchTerm === '' || 
                               product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                               product.brand.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                               product.description.toLowerCase().includes(this.searchTerm.toLowerCase());

          return matchesBrand && matchesPrice && matchesRating && matchesStock && matchesSearch;
        });

        this.filteredProducts = filteredProducts;
        this.filterConfig.productCount = this.filteredProducts.length;
        this.sortProducts();
      })
    );
  }

  sortProducts() {
    switch (this.sortBy) {
      case 'price-low':
        this.filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        this.filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        this.filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        this.filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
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

  getDiscountPercentage(originalPrice: number, currentPrice: number): number {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  }

}
