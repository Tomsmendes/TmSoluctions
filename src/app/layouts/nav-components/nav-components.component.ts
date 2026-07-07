import { Component, OnInit } from '@angular/core';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-nav-components',
  templateUrl: './nav-components.component.html',
  styleUrls: ['./nav-components.component.css']
})
export class NavComponentsComponent implements OnInit {

  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  constructor() { }

  ngOnInit(): void {
  }

}
