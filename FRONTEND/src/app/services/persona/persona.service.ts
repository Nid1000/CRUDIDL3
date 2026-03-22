import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PersonaDto } from '../../models/persona/PersonaDto.model';
import { Observable } from 'rxjs';
import { URLS } from '../../Constants/url.constants';

@Injectable({
  providedIn: 'root'
})
export class PersonaService {
  http = inject(HttpClient);
  private apiUrl = URLS.persona;

  getAll(): Observable<PersonaDto[]> {
    return this.http.get<PersonaDto[]>(this.apiUrl);
  }

  create(data: PersonaDto): Observable<PersonaDto> {
    return this.http.post<PersonaDto>(this.apiUrl, data);
  }

  update(id: number, data: PersonaDto): Observable<PersonaDto> {
    return this.http.put<PersonaDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
