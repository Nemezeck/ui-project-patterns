import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private api = 'http://localhost:8080/api/students';

  constructor(private http: HttpClient) {}

  create(data: any) {
    return this.http.post(this.api, data);
  }

  getAll() {
    return this.http.get<any[]>(this.api);
  }

  getByCode(code: string) {
    return this.http.get(`${this.api}/${code}`);
  }

  getSchedule(code: string) {
    return this.http.get(`${this.api}/${code}/schedule`);
  }
}
