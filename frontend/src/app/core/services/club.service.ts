import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Club } from '../../shared/models/club.models';

@Injectable({
  providedIn: 'root'
})
export class ClubService {

  private ApiUrl = '/api/club/perfil'; 

  constructor(private http: HttpClient) { }

  getClubPerfil(): Observable<Club> {
    return this.http.get<Club>(this.ApiUrl);
  }
  updateClubProfile(profile: Club): Observable<any> {
    return this.http.put(this.ApiUrl, profile);
  }
}