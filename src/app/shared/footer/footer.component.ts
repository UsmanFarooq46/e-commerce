import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  standalone: true
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  // Footer links data
  quickLinks = [
    { name: 'About Us', route: '/about' },
    { name: 'Contact', route: '/contact' },
    { name: 'Privacy Policy', route: '/privacy' },
    { name: 'Terms of Service', route: '/terms' },
    { name: 'Shipping Info', route: '/shipping' },
    { name: 'Returns', route: '/returns' }
  ];

  categories = [
    { name: 'Hair Care', route: '/hair-care' },
    { name: 'Skin Care', route: '/skin-care' },
    { name: 'Makeup', route: '/makeup' },
    { name: 'Fragrance', route: '/fragrance' },
    { name: 'Shop All', route: '/shop-all' },
    { name: 'Deals', route: '/deals' }
  ];

  customerService = [
    { name: 'Help Center', route: '/help' },
    { name: 'Track Your Order', route: '/track-order' },
    { name: 'Size Guide', route: '/size-guide' },
    { name: 'Beauty Tips', route: '/beauty-tips' },
    { name: 'Gift Cards', route: '/gift-cards' },
    { name: 'Loyalty Program', route: '/loyalty' }
  ];

  socialLinks = [
    { name: 'Facebook', icon: 'facebook', url: 'https://facebook.com' },
    { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com' },
    { name: 'Twitter', icon: 'twitter', url: 'https://twitter.com' },
    { name: 'YouTube', icon: 'youtube', url: 'https://youtube.com' },
    { name: 'TikTok', icon: 'tiktok', url: 'https://tiktok.com' }
  ];

  contactInfo = {
    phone: '+92 300 1234567',
    email: 'support@beautyshop.pk',
    address: '123 Beauty Street, Karachi, Pakistan'
  };

  paymentMethods = [
    { name: 'Visa', icon: 'visa' },
    { name: 'Mastercard', icon: 'mastercard' },
    { name: 'PayPal', icon: 'paypal' },
    { name: 'JazzCash', icon: 'jazzcash' },
    { name: 'EasyPaisa', icon: 'easypaisa' }
  ];
}
