import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  qr = 'assets/img/Qrcode 1.png';
  app = 'assets/img/app store.png';
  google = 'assets/img/google .png';
}
