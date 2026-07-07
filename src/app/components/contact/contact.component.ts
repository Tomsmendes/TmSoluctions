import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  public image2 = "/assets/image/contact.png";

  submitted = false;

  constructor() {}

  ngOnInit(): void {}

  onSubmit(form: any) {
    this.submitted = true;

    if (form.invalid) {
      return;
    }

    const nome = form.value.nome;

    alert(`${nome}, os teus dados foram enviados com sucesso`);
    form.reset();
    this.submitted = false;
  }
}