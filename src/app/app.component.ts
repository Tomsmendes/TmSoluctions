import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  userName = 'Tomás Mendes';

  userData = {
    email: 'tomas@gmail.com',
    role: 'Admin'
  }

  pag: boolean = false

  title = 'ProjectTEste';

  mostrar(): void {
    this.pag = !this.pag
  } 
}
