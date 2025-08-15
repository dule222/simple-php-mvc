import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
  viewCart = false;
products = [
  { name: 'Laptop', price: 1200, quantity: 1, image: 'assets/images/laptop.jpeg' },
  { name: 'Phone', price: 800, quantity: 1, image: 'assets/images/phone.jpg' },
  { name: 'Headphones', price: 150, quantity: 1, image: 'assets/images/headphones.jpg' },
  { name: 'Smartwatch', price: 250, quantity: 1, image: 'assets/images/smartwatch.jpg' },
  { name: 'Camera', price: 500, quantity: 1, image: 'assets/images/camera.jpg' },
  { name: 'Laptop', price: 1200, quantity: 1, image: 'assets/images/laptop.jpg' },
  { name: 'Phone', price: 800, quantity: 1, image: 'assets/images/phone.jpg' },
  { name: 'Headphones', price: 150, quantity: 1, image: 'assets/images/headphones.jpg' },
  { name: 'Smartwatch', price: 250, quantity: 1, image: 'assets/images/smartwatch.jpg' },
  { name: 'Camera', price: 500, quantity: 1, image: 'assets/images/camera.jpg' }
];


  cart: any[] = [];

  addToCart(product: any) {
    this.cart.push({ ...product });
  }

  getTotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  clearCart() {
    this.cart = [];
  }
}
