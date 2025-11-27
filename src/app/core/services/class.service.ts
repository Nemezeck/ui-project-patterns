import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SchoolClass } from '../models/school-class';

@Injectable({
  providedIn: 'root',
})
export class ClassService {
  
  private apiUrl = 'http://localhost:8080/api/classes';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getByCode(code: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${code}`);
  }

  create(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  assignTeacher(classCode: string, teacherCode: string) {
    return this.http.put(`${this.apiUrl}/${classCode}/assign-teacher/${teacherCode}`, {});
  }

  updateTime(classCode: string, startTime: string) {
    return this.http.put(`${this.apiUrl}/${classCode}/update-time?startTime=${startTime}`, {});
  }

  enrollStudent(data: any) {
    return this.http.post(`${this.apiUrl}/enroll`, data);
  }

  unenroll(studentCode: string, classCode: string) {
    return this.http.delete(`${this.apiUrl}/unenroll/${studentCode}/${classCode}`);
  }
    getUnassignedClasses(): Observable<SchoolClass[]> {
    return this.http.get<SchoolClass[]>(`${this.apiUrl}/unassigned`);
  }

  getAssignedClasses(): Observable<SchoolClass[]> {
    return this.http.get<SchoolClass[]>(`${this.apiUrl}/assigned`);
  }

  getMorningClasses(): Observable<SchoolClass[]> {
    return this.http.get<SchoolClass[]>(`${this.apiUrl}/morning`);
  }

  getAfternoonClasses(): Observable<SchoolClass[]> {
    return this.http.get<SchoolClass[]>(`${this.apiUrl}/afternoon`);
  }

  getMWFClasses(): Observable<SchoolClass[]> {
    return this.http.get<SchoolClass[]>(`${this.apiUrl}/mwf`);
  }

  getTuesdayThursdayClasses(): Observable<SchoolClass[]> {
    return this.http.get<SchoolClass[]>(`${this.apiUrl}/tth`);
  }

  getMorningMWFWithTeachers(): Observable<SchoolClass[]> {
    return this.http.get<SchoolClass[]>(`${this.apiUrl}/morning-mwf-with-teachers`);
  }
}
