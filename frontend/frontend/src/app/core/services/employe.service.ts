import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employe {
  _id?: string;
  fullname: string;
  email: string;
  password?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeService {
  private apiUrl = 'http://localhost:3000/api/employes';

  constructor(private http: HttpClient) {}

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  getAll(): Observable<Employe[]> {
    return this.http.get<Employe[]>(this.apiUrl, { headers: this.headers() });
  }

  getById(id: string): Observable<Employe> {
    return this.http.get<Employe>(`${this.apiUrl}/${id}`, { headers: this.headers() });
  }

  create(employe: Employe): Observable<Employe> {
    return this.http.post<Employe>(this.apiUrl, employe, { headers: this.headers() });
  }

  update(id: string, employe: Employe): Observable<Employe> {
    return this.http.put<Employe>(`${this.apiUrl}/${id}`, employe, { headers: this.headers() });
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.headers() });
  }
}