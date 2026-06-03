import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-newcomponent',
  templateUrl: './newcomponent.component.html',
  styleUrls: ['./newcomponent.component.css']
})
export class NewcomponentComponent implements OnInit {

  name : string = "Tomás Mendes"
  age = "19"
  profission = "Programador"
  hobies = [ "correr", "Caminhar", "Sei lá"]
  carro = {
    nome: "Polo",
    ano: "1990"
  }

  constructor() { }

  ngOnInit(): void {
  }

}
