import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonaTipoDocumentoDto } from '../../models/persona/PersonaTipoDocumentoDto.model';
import { URLS } from '../../Constants/url.constants';

@Injectable({
  providedIn: 'root',
})
export class PersonTipoDocumentoServices {
  http = inject(HttpClient);
  private apiUrl = URLS.personaTipoDocumento;

  getAll(): Observable<PersonaTipoDocumentoDto[]> {
    return this.http.get<PersonaTipoDocumentoDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<PersonaTipoDocumentoDto> {
    return this.http.get<PersonaTipoDocumentoDto>(`${this.apiUrl}/${id}`);
  }

  create(data: PersonaTipoDocumentoDto): Observable<PersonaTipoDocumentoDto> {
    return this.http.post<PersonaTipoDocumentoDto>(this.apiUrl, data);
  }

  update(data: PersonaTipoDocumentoDto): Observable<PersonaTipoDocumentoDto> {
    return this.http.put<PersonaTipoDocumentoDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
