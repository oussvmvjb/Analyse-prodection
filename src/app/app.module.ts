import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { StoreComponent } from './pages/store/store.component';
import { FripComponent } from './pages/frip/frip.component';
import { CostemComponent } from './pages/costem/costem.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { AfricaComponent } from './africa/africa.component';
import { NgxEchartsModule } from 'ngx-echarts';
import { HttpClientModule } from '@angular/common/http';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    StoreComponent,
    FripComponent,
    CostemComponent,
    ProductDetailComponent,
    AfricaComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
     HttpClientModule,
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
