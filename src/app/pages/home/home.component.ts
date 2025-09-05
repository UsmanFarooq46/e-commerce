import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: true,
})
export class HomeComponent {
  // Featured products data
  featuredProducts = [
    {
      id: 1,
      name: 'Vitamin C Brightening Serum',
      price: 45.99,
      originalPrice: 59.99,
      image: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400',
      rating: 4.8,
      reviews: 1247,
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Hydrating Hair Mask',
      price: 32.99,
      originalPrice: 42.99,
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
      rating: 4.6,
      reviews: 892,
      badge: 'New'
    },
    {
      id: 3,
      name: 'Anti-Aging Night Cream',
      price: 67.99,
      originalPrice: 89.99,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
      rating: 4.4,
      reviews: 634,
      badge: 'Sale'
    }
  ];

  // Categories data
  categories = [
    {
      name: 'Skin Care',
      image: 'images/skin_care.jpeg',
      count: 245
    },
    {
      name: 'Hair Care',
      image: 'images/hair_care.jpeg',
      count: 189
    },
    {
      name: 'Makeup',
      image: 'images/makeup.jpeg',
      count: 156
    },
    {
      name: 'Fragrance',
      image: 'images/fragerance.jpeg',
      count: 98
    }
  ];

  // Testimonials data
  testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Beauty Enthusiast',
      content: 'The Vitamin C serum transformed my skin! I can see the difference in just 2 weeks. Amazing results!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100'
    },
    {
      name: 'Maria Rodriguez',
      role: 'Hair Care Lover',
      content: 'Best hair mask I\'ve ever used! My hair is so soft and shiny now. Will definitely repurchase!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
    },
    {
      name: 'Jessica Kim',
      role: 'Skincare Expert',
      content: 'The night cream is incredible! Woke up with glowing skin. The quality is outstanding and worth every penny.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100'
    }
  ];

  // Newsletter subscription
  onNewsletterSubmit(email: string) {
    console.log('Newsletter subscription:', email);
    // Implement newsletter subscription logic here
  }

  // Get background image URL
  getBackgroundImageUrl(imagePath: string): string {
    console.log("imagePath", imagePath);
    const fullUrl = `url('${imagePath}')`;
    console.log("Full URL:", fullUrl);
    return fullUrl;
  }
}
