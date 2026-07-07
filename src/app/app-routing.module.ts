import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './layouts/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { ServicesComponent } from './components/services/services.component';
import { error } from 'console';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { ImagesComponent } from './components/images/images.component';

const routes: Routes = [

  { path: '', component:HomeComponent},
  { path: 'about', component:AboutComponent },
  { path: 'contact', component:ContactComponent },
  { path: 'services', component:ServicesComponent },
  { path: 'images', component: ImagesComponent },
  { path: '**', redirectTo: '404' },
  { path: '404', component: NotfoundComponent },
  
  

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
      scrollOffset: [0, 80]
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
