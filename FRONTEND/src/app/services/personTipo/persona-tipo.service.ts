import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonaTipoDto } from '../../models/persona/PersonaTipoDto.model';
import { URLS } from '../../Constants/url.constants';

@Injectable({
  providedIn: 'root'
})
export class PersonaTipoService {
  http = inject(HttpClient);
  private apiUrl = URLS.personaTipo;

  getAll(): Observable<PersonaTipoDto[]> {
    return this.http.get<PersonaTipoDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<PersonaTipoDto> {
    return this.http.get<PersonaTipoDto>(`${this.apiUrl}/${id}`);
  }

  create(data: PersonaTipoDto): Observable<PersonaTipoDto> {
    return this.http.post<PersonaTipoDto>(this.apiUrl, data);
  }

  update(data: PersonaTipoDto): Observable<PersonaTipoDto> {
    return this.http.put<PersonaTipoDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
