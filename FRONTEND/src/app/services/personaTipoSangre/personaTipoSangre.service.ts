import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonaTipoSangreDto } from '../../models/persona/PersonaTipoSangreDto.model';
import { URLS } from '../../Constants/url.constants';

@Injectable({
  providedIn: 'root'
})
export class PersonaTipoSangreService {
  http = inject(HttpClient);
  private apiUrl = URLS.personaTipoSangre;

  getAll(): Observable<PersonaTipoSangreDto[]> {
    return this.http.get<PersonaTipoSangreDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<PersonaTipoSangreDto> {
    return this.http.get<PersonaTipoSangreDto>(`${this.apiUrl}/${id}`);
  }

  create(data: PersonaTipoSangreDto): Observable<PersonaTipoSangreDto> {
    return this.http.post<PersonaTipoSangreDto>(this.apiUrl, data);
  }

  update(data: PersonaTipoSangreDto): Observable<PersonaTipoSangreDto> {
    return this.http.put<PersonaTipoSangreDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
