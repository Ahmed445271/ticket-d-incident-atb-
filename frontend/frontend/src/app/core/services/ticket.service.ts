import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private api = 'http://localhost:3000/api/tickets';

  constructor(private http: HttpClient) {}

  private authHeaders() {
    const token = localStorage.getItem('token');
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) };
  }

  getAll()                      { return this.http.get<any[]>(this.api, this.authHeaders()); }
  getById(id: string)           { return this.http.get<any>(`${this.api}/${id}`, this.authHeaders()); }
  create(data: any)             { return this.http.post(this.api, data, this.authHeaders()); }
  update(id: string, data: any) { return this.http.put(`${this.api}/${id}`, data, this.authHeaders()); }
  delete(id: string)            { return this.http.delete(`${this.api}/${id}`, this.authHeaders()); }
  getMesTickets(): Observable<any[]> { return this.http.get<any[]>(`${this.api}/mes-tickets`, this.authHeaders()); }
}