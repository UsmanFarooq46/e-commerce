import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface FilterBrand {
  name: string;
  count: number;
}

export interface FilterState {
  selectedCategory: string;
  selectedBrands: string[];
  priceRange: { min: number; max: number };
  selectedRating: number;
  inStockOnly: boolean;
}

export interface FilterConfig {
  categories: FilterCategory[];
  brands: FilterBrand[];
  priceRange: { min: number; max: number };
  showSidebar: boolean;
  productCount: number;
}

@Component({
  selector: 'app-product-filter',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-filter.component.html',
  styleUrl: './product-filter.component.scss',
  standalone: true
})
export class ProductFilterComponent implements OnInit {
  @Input() config!: FilterConfig;
  @Input() filterState!: FilterState;
  
  @Output() filterChange = new EventEmitter<FilterState>();
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() clearAllFilters = new EventEmitter<void>();

  ngOnInit() {
    if (!this.config) {
      this.config = {
        categories: [],
        brands: [],
        priceRange: { min: 0, max: 50000 },
        showSidebar: true,
        productCount: 0
      };
    }
    
    if (!this.filterState) {
      this.filterState = {
        selectedCategory: 'all',
        selectedBrands: [],
        priceRange: { min: 0, max: 50000 },
        selectedRating: 0,
        inStockOnly: false
      };
    }
  }

  onCategoryChange(category: string) {
    this.filterState.selectedCategory = category;
    this.emitFilterChange();
  }

  toggleBrand(brand: string) {
    const index = this.filterState.selectedBrands.indexOf(brand);
    if (index > -1) {
      this.filterState.selectedBrands.splice(index, 1);
    } else {
      this.filterState.selectedBrands.push(brand);
    }
    this.emitFilterChange();
  }

  updatePriceRange() {
    this.emitFilterChange();
  }

  updateRating(rating: number) {
    this.filterState.selectedRating = rating;
    this.emitFilterChange();
  }

  toggleStockFilter() {
    this.filterState.inStockOnly = !this.filterState.inStockOnly;
    this.emitFilterChange();
  }

  onClearAllFilters() {
    this.filterState = {
      selectedCategory: 'all',
      selectedBrands: [],
      priceRange: { min: 0, max: 50000 },
      selectedRating: 0,
      inStockOnly: false
    };
    this.clearAllFilters.emit();
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  private emitFilterChange() {
    this.filterChange.emit({ ...this.filterState });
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
