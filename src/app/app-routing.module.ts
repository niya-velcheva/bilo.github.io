import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', loadChildren: () => import('./@components/home/home.module').then(m => m.HomeModule) },
  { path: 'shop', loadChildren: () => import('./@components/shop/shop.module').then(m => m.ShopModule) },
  { path: 'about', loadChildren: () => import('./@components/about/about.module').then(m => m.AboutModule) },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
