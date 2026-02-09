import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './features/header/header.component';
import { HomeComponent } from './features/home/home.component';
import { TodayComponent } from './features/today/today.component';
import { CategoryComponent } from './features/category/category.component';
import { ThisMonthComponent } from './features/this-month/this-month.component';
import { OurProductComponent } from './features/our-product/our-product.component';
import { FeatureComponent } from './features/feature/feature.component';
import { FooterComponent } from './features/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    TodayComponent,
    CategoryComponent,
    ThisMonthComponent,
    OurProductComponent,
    FeatureComponent,
    FooterComponent,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
