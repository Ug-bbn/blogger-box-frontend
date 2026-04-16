import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Category } from '../data/category';

@Injectable({ providedIn: 'root' })
export class CategoryService {

  private readonly categoriesUrl = `${environment.apiBaseUrl}/v1/categories`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Category[]> {
    return this.http.get<Category[]>(this.categoriesUrl);
  }
}
