import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-this-month',
  templateUrl: './this-month.component.html',
  styleUrls: ['./this-month.component.css'],
})
export class ThisMonthComponent implements OnInit {
  constructor() {}

  thisMonth1: string = 'assets/img/3(this-month1).png';
  thisMonth2: string = 'assets/img/3(this-month2).png';
  thisMonth3: string = 'assets/img/3(this-month3).png';
  thisMonth4: string = 'assets/img/3(this-month4).png';
  thisMonth5: string = 'assets/img/3(this-month5).png';

  day: string = '00';
  hours: string = '00';
  minutes: string = '00';
  seconds: string = '00';

  private intervalId: any;

  ngOnInit(): void {
    this.updateTime();
    this.intervalId = setInterval(() => {
      this.updateTime();
    }, 1000);
  }

  // clean memmory
  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  updateTime(): void {
    const now = new Date();

    //  day of month (1 – 31)
    // padStart(2, '0') → (8 → "08"),(1 → "01")

    this.day = String(now.getDate()).padStart(2, '0');

    //  real time
    this.hours = String(now.getHours()).padStart(2, '0');
    this.minutes = String(now.getMinutes()).padStart(2, '0');
    this.seconds = String(now.getSeconds()).padStart(2, '0');
  }
}
