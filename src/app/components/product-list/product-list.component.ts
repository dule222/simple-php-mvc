import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products = [
    { name: 'Laptop', price: 1200, image: 'assets/images/laptop.jpeg', description: 'Powerful laptop with 16GB RAM & 512GB SSD', quantity: 1 },
    { name: 'Phone', price: 800, image: '/assets/phone.jpg', description: '5G smartphone with 128GB storage', quantity: 1 },
    { name: 'Headphones', price: 150, image: '/assets/headphones.jpg', description: 'Noise-cancelling wireless headphones', quantity: 1 }
  ];

  constructor(private cartService: CartService) {}

  addToCart(product: any) {
    this.cartService.addToCart({ ...product });
    alert(`${product.name} added to cart!`);
  }
}
