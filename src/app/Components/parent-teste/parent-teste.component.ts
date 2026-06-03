import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-parent-teste',
  templateUrl: './parent-teste.component.html',
  styleUrls: ['./parent-teste.component.css']
})
export class ParentTesteComponent implements OnInit {

  posso: boolean = true

  nposso: boolean = false
  

  @Input() name: string = ""

  @Input() userData!: {email: string, role: string}

  constructor() { }

  ngOnInit(): void {
  }

  showmessage(): void {
    this.nposso = !this.nposso
  }

}
