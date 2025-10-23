import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PlayerModel } from '../model/player-item.model';

@Injectable({
  providedIn: 'root'
})

export class PlayersServices {
  apiUrl = 'http://localhost:8080/players'
  constructor(private httpClient: HttpClient) {}

  getPlayers(filters?: {name?: string; club?: string; position?: string}) : Observable<PlayerModel[]> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    let params = new HttpParams();

    if(filters){
      if (filters.name) params = params.set('long_name', filters.name);
      else if (filters.club) params = params.set('club_name', filters.club);
      else if (filters.position) params = params.set('player_positions', filters.position);
    }

    return this.httpClient.get<PlayerModel[]>(this.apiUrl, { params, headers });
  }

  getPlayerById(id: number): Observable<PlayerModel> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.httpClient.get<PlayerModel>(this.apiUrl + `/${id}`, { headers });
  }

  updatePlayer(id: number, playerData: Partial<PlayerModel>): Observable<PlayerModel> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    
    return this.httpClient.put<PlayerModel>(this.apiUrl + `/${id}`, playerData, { headers });
  }

  createPlayer(playerData: Partial<PlayerModel>): Observable<PlayerModel> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    
    return this.httpClient.post<PlayerModel>(this.apiUrl, playerData, { headers });
  }

  exportCSV(filters?: { name?: string; club?: string; position?: string }): Observable<Blob> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    let params = new HttpParams();

    if (filters) {
      if (filters.name) params = params.set('long_name', filters.name);
      if (filters.club) params = params.set('club_name', filters.club);
      if (filters.position) params = params.set('player_positions', filters.position);
    }

    return this.httpClient.get(`${this.apiUrl}/export/csv`, {
      params,
      headers,
      responseType: 'blob'
    });
  }
}
