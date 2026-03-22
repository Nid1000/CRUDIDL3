import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';
import { PersonaTipoDocumentoDto } from '../../../models/persona/PersonaTipoDocumentoDto.model';
import { PersonaTipoSangreDto } from '../../../models/persona/PersonaTipoSangreDto.model';
import { PersonaTipoSexoDto } from '../../../models/persona/PersonaTipoSexoDto.model';
import { PersonaTipoDto } from '../../../models/persona/PersonaTipoDto.model';
import { PersonaService } from '../../../services/persona/persona.service';
import { PersonaTipoSangreService } from '../../../services/personaTipoSangre/personaTipoSangre.service';
import { PersonaTipoSexoService } from '../../../services/personaTipoSexo/PersonaTipoSexo.service';
import { PersonTipoDocumentoServices } from '../../../services/personTipoDocumento/person-tipo-documento.service';
import { PersonaTipoService } from '../../../services/personTipo/persona-tipo.service';
import { MantenimientoPersonaEditarComponent } from '../mantenimiento-persona-editar/mantenimiento-persona-editar.component';

@Component({
  selector: 'app-mantenimiento-persona-list',
  imports: [MantenimientoPersonaEditarComponent, RouterLink],
  templateUrl: './mantenimiento-persona-list.component.html',
  styleUrls: ['./mantenimiento-persona-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MantenimientoPersonaListComponent implements OnInit {
  _personaService = inject(PersonaService);
  _personaTipoDocumentoService = inject(PersonTipoDocumentoServices);
  _personaTipoSexoService = inject(PersonaTipoSexoService);
  _personaTipoService = inject(PersonaTipoService);
  _personaTipoSangreService = inject(PersonaTipoSangreService);

  personas = signal<PersonaDto[]>([]);
  tiposDocumentos: PersonaTipoDocumentoDto[] = [];
  tiposSexos: PersonaTipoSexoDto[] = [];
  tiposPersona: PersonaTipoDto[] = [];
  tiposSangre: PersonaTipoSangreDto[] = [];
  mostrarModal = false;
  modoEdicion: 'crear' | 'editar' = 'crear';
  personaSeleccionada: PersonaDto | null = null;

  ngOnInit(): void {
    this.getAllPersonas();
    this.getTipos();
  }

  getTipos(): void {
    forkJoin({
      tiposDocumentos: this._personaTipoDocumentoService.getAll(),
      tiposSexos: this._personaTipoSexoService.getAll(),
      tiposSangre: this._personaTipoSangreService.getAll(),
      tiposPersona: this._personaTipoService.getAll(),
    }).subscribe({
      next: ({ tiposDocumentos, tiposSexos, tiposSangre, tiposPersona }) => {
        this.tiposDocumentos = tiposDocumentos;
        this.tiposSexos = tiposSexos;
        this.tiposSangre = tiposSangre;
        this.tiposPersona = tiposPersona;
      },
      error: () => {},
    });
  }

  getAllPersonas(): void {
    this._personaService.getAll().subscribe({
      next: (data) => this.personas.set(data),
      error: () => {},
    });
  }

  abrirAgregar(): void {
    this.modoEdicion = 'crear';
    this.personaSeleccionada = null;
    this.mostrarModal = true;
  }

  abrirEditar(persona: PersonaDto): void {
    this.modoEdicion = 'editar';
    this.personaSeleccionada = { ...persona };
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.personaSeleccionada = null;
  }

  onGuardado(): void {
    this.cerrarModal();
    this.getAllPersonas();
  }

  eliminarPersona(persona: PersonaDto): void {
    const confirmado = window.confirm(
      `¿Esta seguro de eliminar el registro de ${persona.nombres ?? ''} ${persona.apellidoPaterno ?? ''}?`
    );

    if (!confirmado) {
      return;
    }

    this._personaService.delete(persona.id).subscribe({
      next: () => this.getAllPersonas(),
      error: () => {},
    });
  }
}
