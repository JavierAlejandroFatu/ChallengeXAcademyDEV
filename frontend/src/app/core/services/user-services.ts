import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserServices {
  apiUrl = 'http://localhost:8080/users';
  
  constructor(private httpClient: HttpClient){}

  signUp(username: string, password: string): Observable<any> {
    return this.httpClient.post<any>(`${this.apiUrl}/register`, { username, password });
  }

  login(username: string, password: string): Observable<any> {
    return this.httpClient.post<any>(`${this.apiUrl}/login`, { username, password });
  }

}
