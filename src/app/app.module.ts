import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NewcomponentComponent } from './Components/newcomponent/newcomponent.component';
import { ParentTesteComponent } from './Components/parent-teste/parent-teste.component';

@NgModule({
  declarations: [
    AppComponent,
    NewcomponentComponent,
    ParentTesteComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
