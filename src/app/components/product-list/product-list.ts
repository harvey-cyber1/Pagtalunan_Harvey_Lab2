import { Component } from '@angular/core'; 

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, image: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Smart Watch', price: 149.99, image: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Portable Charger', price: 29.99, image: 'https://via.placeholder.com/150' }
  ];
}