import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-hero',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-hero.component.html',
  styleUrl: './product-hero.component.scss',
  standalone: true
})
export class ProductHeroComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() searchPlaceholder: string = '';
  @Input() searchTerm: string = '';
  @Output() searchChange = new EventEmitter<string>();

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchChange.emit(target.value);
  }
}
