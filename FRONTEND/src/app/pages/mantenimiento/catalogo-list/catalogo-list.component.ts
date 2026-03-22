import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { PersonaTipoDto } from '../../../models/persona/PersonaTipoDto.model';
import { PersonaTipoSangreService } from '../../../services/personaTipoSangre/personaTipoSangre.service';
import { PersonaTipoSexoService } from '../../../services/personaTipoSexo/PersonaTipoSexo.service';
import { PersonTipoDocumentoServices } from '../../../services/personTipoDocumento/person-tipo-documento.service';
import { PersonaTipoService } from '../../../services/personTipo/persona-tipo.service';

type CatalogoKey =
  | 'personaTipo'
  | 'personaTipoDocumento'
  | 'personaTipoSexo'
  | 'personaTipoSangre';

type CatalogoService = {
  getAll: () => Observable<PersonaTipoDto[]>;
  create: (data: PersonaTipoDto) => Observable<PersonaTipoDto>;
  update: (data: PersonaTipoDto) => Observable<PersonaTipoDto>;
  delete: (id: number) => Observable<void>;
};

@Component({
  selector: 'app-catalogo-list',
  imports: [ReactiveFormsModule],
  templateUrl: './catalogo-list.component.html',
  styleUrl: './catalogo-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogoListComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly formBuilder = inject(FormBuilder);
  private readonly personaTipoService = inject(PersonaTipoService);
  private readonly personaTipoDocumentoService = inject(PersonTipoDocumentoServices);
  private readonly personaTipoSexoService = inject(PersonaTipoSexoService);
  private readonly personaTipoSangreService = inject(PersonaTipoSangreService);

  readonly items = signal<PersonaTipoDto[]>([]);
  readonly titulo = signal('Catalogo');
  readonly mostrarModal = signal(false);
  readonly editandoId = signal(0);
  readonly cargando = signal(false);

  readonly form = this.formBuilder.group({
    codigo: ['', [Validators.required]],
    descripcion: ['', [Validators.required]],
  });

  ngOnInit(): void {
    const data = this.route.snapshot.data;
    this.titulo.set((data['titulo'] as string) ?? 'Catalogo');
    this.cargarItems();
  }

  abrirCrear(): void {
    this.editandoId.set(0);
    this.form.reset({ codigo: '', descripcion: '' });
    this.mostrarModal.set(true);
  }

  abrirEditar(item: PersonaTipoDto): void {
    this.editandoId.set(item.id);
    this.form.reset({
      codigo: item.codigo ?? '',
      descripcion: item.descripcion ?? '',
    });
    this.mostrarModal.set(true);
  }

  cerrarModal(): void {
    this.mostrarModal.set(false);
    this.form.reset({ codigo: '', descripcion: '' });
    this.editandoId.set(0);
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.cargando()) {
      return;
    }

    this.cargando.set(true);

    const payload: PersonaTipoDto = {
      id: this.editandoId(),
      codigo: this.form.getRawValue().codigo ?? '',
      descripcion: this.form.getRawValue().descripcion ?? '',
    };

    const request$ = payload.id > 0
      ? this.currentService.update(payload)
      : this.currentService.create(payload);

    request$.subscribe({
      next: () => {
        this.cerrarModal();
        this.cargarItems();
      },
      error: () => {
        this.cargando.set(false);
      },
      complete: () => {
        this.cargando.set(false);
      },
    });
  }

  eliminar(item: PersonaTipoDto): void {
    const confirmado = window.confirm(`Deseas eliminar ${item.descripcion}?`);
    if (!confirmado) {
      return;
    }

    this.currentService.delete(item.id).subscribe({
      next: () => this.cargarItems(),
      error: () => {},
    });
  }

  private cargarItems(): void {
    this.currentService.getAll().subscribe({
      next: (items) => this.items.set(items),
      error: () => {},
    });
  }

  private get currentService(): CatalogoService {
    const catalogo = (this.route.snapshot.data['catalogo'] as CatalogoKey) ?? 'personaTipo';

    const services: Record<CatalogoKey, CatalogoService> = {
      personaTipo: this.personaTipoService,
      personaTipoDocumento: this.personaTipoDocumentoService,
      personaTipoSexo: this.personaTipoSexoService,
      personaTipoSangre: this.personaTipoSangreService,
    };

    return services[catalogo];
  }
}
