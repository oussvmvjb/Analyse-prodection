import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StoreComponent } from './pages/store/store.component';
import { FripComponent } from './pages/frip/frip.component';
import { CostemComponent } from './pages/costem/costem.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { AfricaComponent } from './africa/africa.component';

const routes: Routes = [
  { path: '', redirectTo: 'store', pathMatch: 'full' },
  { path: 'store', component: StoreComponent },
  { path: 'frip', component: FripComponent },
  { path: 'costem', component: CostemComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'africa', component: AfricaComponent }


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
