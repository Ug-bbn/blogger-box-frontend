import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Post, PostCreateInput } from '../data/post';

@Injectable({ providedIn: 'root' })
export class PostService {

  private readonly postsUrl = `${environment.apiBaseUrl}/v1/posts`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Post[]> {
    return this.http.get<Post[]>(this.postsUrl);
  }

  create(input: PostCreateInput): Observable<Post> {
    return this.http.post<Post>(this.postsUrl, input);
  }
}
