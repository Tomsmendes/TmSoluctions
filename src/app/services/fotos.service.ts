import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FotosService {

  private apiUrl = 'https://picsum.photos/v2/list';

  constructor(private http: HttpClient) {}

  getFotos(filter: any): Observable<any[]> { 

    const params = { page: filter?.page,
                     limit: filter?.limit 
    }

    return this.http.get<any[]>(this.apiUrl, { params });
  }

  paginate(data: any[], page: number, limit: number): any[] {
    const start = page * limit;
    return data.slice(start, start + limit);
  }

  hasNextPage(data: any[], page: number, limit: number): boolean {
    return (page + 1) * limit < data.length;
  }

  hasPrevPage(page: number): boolean {
    return page > 0;
  }
}
