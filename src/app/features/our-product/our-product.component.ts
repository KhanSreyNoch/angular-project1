import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-product',
  templateUrl: './our-product.component.html',
  styleUrls: ['./our-product.component.css'],
})
export class OurProductComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  ourProduct1: string = 'assets/img/4(our-product1).png';
  ourProduct2: string = 'assets/img/4(our-product2).png';
  ourProduct3: string = 'assets/img/4(our-product3).png';
  ourProduct4: string = 'assets/img/4(our-product4).png';
  ourProduct5: string = 'assets/img/4(our-product5).png';
  ourProduct6: string = 'assets/img/4(our-product6).png';
  ourProduct7: string = 'assets/img/4(our-product7).png';
  ourProduct8: string = 'assets/img/4(our-product8).png';
}
