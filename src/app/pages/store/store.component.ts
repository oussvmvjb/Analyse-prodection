import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductDetailComponent } from '../product-detail/product-detail.component';
@Component({
  selector: 'app-store',
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.scss']
})
export class StoreComponent {
constructor(private router: Router) {}
  storeItems = [
  {
    id: 1,
    name: ' black T-shirt ',
    description: '100% قطن - ألوان متنوعة',
    price: 35,
    image: '../../../assets/bt.jpg'
  },
  {
    id: 2,
    name: 'white T-shirt',
    description: 'موديل صيفي خفيف',
    price: 50,
    image: '../../../assets/wt.jfif'
  },
  {
    id: 3,
    name: 'shoes',
    description: 'مريح وعصري',
    price: 90,
    image: '../../../assets/nike.jpeg'
  }
];
goToProduct(id: number) {
  this.router.navigate(['/product', id]);
}
}
