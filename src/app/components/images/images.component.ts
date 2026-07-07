import { Component, OnInit } from '@angular/core';
import { FotosService } from '../../services/fotos.service';

@Component({
  selector: 'app-images',
  templateUrl: './images.component.html',
  styleUrls: ['./images.component.css']
})
export class ImagesComponent implements OnInit {

  allImages: any[] = [];
  images: any[] = [];

  loading = false;

  filter =  { page: 0, limit: 8 };

  constructor(private fotosService: FotosService) {}

  ngOnInit(): void {
    this.loading = true;

    this.fotosService.getFotos(this.filter).subscribe({
      next: (data) => {
        this.allImages = data;
        this.updatePage();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  updatePage(): void {
    this.images = this.fotosService.paginate(
      this.allImages,
      this.filter.page,
      this.filter.limit
    );
  }

  nextPage(): void {
    if (this.fotosService.hasNextPage(this.allImages, this.filter.page, this.filter.limit)) {
      this.filter.page++;
      this.updatePage();
    }
  }

  prevPage(): void {
    if (this.fotosService.hasPrevPage(this.filter.page)) {
      this.filter.page--;
      this.updatePage();
    }
  }
}