import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getList() {
    return this.http.get(`${this.apiUrl}/sciencefiction`);
  }

  getDetail(id: string) {
    return this.http.get(`${this.apiUrl}/sciencefiction/${id}`);
  } 

}