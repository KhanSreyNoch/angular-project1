import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-today',
  templateUrl: './today.component.html',
  styleUrls: ['./today.component.css'],
})
export class TodayComponent implements OnInit {
  constructor() {}

  todayImg1: string = 'assets/img/2(today1).png';
  todayImg2: string = 'assets/img/2(today2).png';
  todayImg3: string = 'assets/img/2(today3).png';
  todayImg4: string = 'assets/img/2(today4).png';
  todayImg5: string = 'assets/img/2(today5).png';
  todayImg6: string = 'assets/img/2(today6).png';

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
