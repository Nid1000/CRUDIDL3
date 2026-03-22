import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';
import { PersonaTipoDocumentoDto } from '../../../models/persona/PersonaTipoDocumentoDto.model';
import { PersonaTipoSangreDto } from '../../../models/persona/PersonaTipoSangreDto.model';
import { PersonaTipoSexoDto } from '../../../models/persona/PersonaTipoSexoDto.model';
import { PersonaTipoDto } from '../../../models/persona/PersonaTipoDto.model';
import { PersonaService } from '../../../services/persona/persona.service';

@Component({
  selector: 'app-mantenimiento-persona-editar',
  imports: [ReactiveFormsModule],
  templateUrl: './mantenimiento-persona-editar.component.html',
  styleUrls: ['./mantenimiento-persona-editar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MantenimientoPersonaEditarComponent {
  persona = input<PersonaDto | null>(null);
  tiposDocumentos = input<PersonaTipoDocumentoDto[] | null>(null);
  tiposPersona = input<PersonaTipoDto[] | null>(null);
  tiposSexo = input<PersonaTipoSexoDto[] | null>(null);
  tiposSangre = input<PersonaTipoSangreDto[] | null>(null);
  modo = input<'crear' | 'editar'>('crear');

  cancelado = output<void>();
  guardado = output<void>();

  private readonly personaService = inject(PersonaService);
  private readonly formBuilder = inject(FormBuilder);

  readonly form = this.formBuilder.group({
    nombres: ['', [Validators.required]],
    idTipoDocumento: [0, [Validators.required, Validators.min(1)]],
    idPersonaTipo: [0, [Validators.required, Validators.min(1)]],
    idTipoSexo: [0, [Validators.required, Validators.min(1)]],
    idTipoSangre: [0, [Validators.required, Validators.min(1)]],
    apellidoPaterno: ['', [Validators.required]],
    apellidoMaterno: [''],
    direccion: [''],
    telefono: [''],
  });

  cargando = false;

  constructor() {
    effect(() => {
      const persona = this.persona();

      this.form.reset({
        nombres: persona?.nombres ?? '',
        apellidoPaterno: persona?.apellidoPaterno ?? '',
        apellidoMaterno: persona?.apellidoMaterno ?? '',
        direccion: persona?.direccion ?? '',
        telefono: persona?.telefono ?? '',
        idTipoDocumento: persona?.idTipoDocumento ?? 0,
        idPersonaTipo: persona?.idPersonaTipo ?? 0,
        idTipoSexo: persona?.idTipoSexo ?? 0,
        idTipoSangre: persona?.idTipoSangre ?? 0,
      });
    });
  }

  onCancelar(): void {
    this.cancelado.emit();
  }

  onGuardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.cargando) {
      return;
    }

    this.cargando = true;

    const valores = this.form.getRawValue();
    const actual = this.persona();
    const nowIso = new Date().toISOString();
    const payload: PersonaDto = {
      id: actual?.id ?? 0,
      idTipoDocumento: valores.idTipoDocumento ?? 0,
      idPersonaTipo: valores.idPersonaTipo ?? 0,
      idTipoSexo: valores.idTipoSexo ?? 0,
      idTipoSangre: valores.idTipoSangre ?? 0,
      nombres: valores.nombres,
      apellidoPaterno: valores.apellidoPaterno,
      apellidoMaterno: valores.apellidoMaterno,
      direccion: valores.direccion,
      telefono: valores.telefono,
      userCreate: actual?.userCreate ?? 1,
      userUpdate: actual?.userUpdate ?? 1,
      dateCreated: actual?.dateCreated ?? nowIso,
      dateUpdate: nowIso,
    };

    const request$ = this.modo() === 'editar' && payload.id > 0
      ? this.personaService.update(payload.id, payload)
      : this.personaService.create(payload);

    request$.subscribe({
      next: () => {
        this.guardado.emit();
      },
      error: () => {
        this.cargando = false;
      },
      complete: () => {
        this.cargando = false;
      },
    });
  }
}
