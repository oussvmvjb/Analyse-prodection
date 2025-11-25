import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent implements OnInit {
  productId!: number;
  product: any;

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
    // أضف باقي المنتجات هنا
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.productId = +this.route.snapshot.paramMap.get('id')!;
    this.product = this.storeItems.find(item => item.id === this.productId);
  }
}
