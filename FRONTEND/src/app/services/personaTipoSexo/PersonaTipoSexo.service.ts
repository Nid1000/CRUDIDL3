import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonaTipoSexoDto } from '../../models/persona/PersonaTipoSexoDto.model';
import { URLS } from '../../Constants/url.constants';

@Injectable({
  providedIn: 'root'
})
export class PersonaTipoSexoService {
  http = inject(HttpClient);
  private apiUrl = URLS.personaTipoSexo;

  getAll(): Observable<PersonaTipoSexoDto[]> {
    return this.http.get<PersonaTipoSexoDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<PersonaTipoSexoDto> {
    return this.http.get<PersonaTipoSexoDto>(`${this.apiUrl}/${id}`);
  }

  create(data: PersonaTipoSexoDto): Observable<PersonaTipoSexoDto> {
    return this.http.post<PersonaTipoSexoDto>(this.apiUrl, data);
  }

  update(data: PersonaTipoSexoDto): Observable<PersonaTipoSexoDto> {
    return this.http.put<PersonaTipoSexoDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
