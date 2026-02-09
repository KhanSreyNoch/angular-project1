import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-feature',
  templateUrl: './feature.component.html',
  styleUrls: ['./feature.component.css'],
})
export class FeatureComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  feature1: string = 'assets/img/5(1).png';
  feature2: string = 'assets/img/5(2).png';
  feature3: string = 'assets/img/5(3).png';
  feature4: string = 'assets/img/5(4).png';
  feature5: string = 'assets/img/5(5).png';
  feature6: string = 'assets/img/5(6).png';
  feature7: string = 'assets/img/5(7).png';
}
