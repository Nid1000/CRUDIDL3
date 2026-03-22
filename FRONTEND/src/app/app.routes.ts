import { Routes } from '@angular/router';
import { AuthComponent } from './pages/auth/auth/auth.component';
import { authGuard } from './guards/auth-guard';
import { MantenimientoPersonaListComponent } from './pages/mantenimiento/mantenimiento-persona-list/mantenimiento-persona-list.component';
import { CatalogoListComponent } from './pages/mantenimiento/catalogo-list/catalogo-list.component';

export const routes: Routes = [
  {
    path: '',
    component: AuthComponent
  },
  {
    path: 'mantenimiento',
    canActivate: [authGuard],
    children: [
      { path: 'personas', component: MantenimientoPersonaListComponent },
      { path: 'persona-tipo', component: CatalogoListComponent, data: { catalogo: 'personaTipo', titulo: 'Tipo de persona' } },
      { path: 'persona-documento', component: CatalogoListComponent, data: { catalogo: 'personaTipoDocumento', titulo: 'Tipo de documento' } },
      { path: 'persona-sexo', component: CatalogoListComponent, data: { catalogo: 'personaTipoSexo', titulo: 'Tipo de sexo' } },
      { path: 'persona-sangre', component: CatalogoListComponent, data: { catalogo: 'personaTipoSangre', titulo: 'Tipo de sangre' } },
    ]
  },
  {
    path: 'personas',
    redirectTo: 'mantenimiento/personas',
    pathMatch: 'full'
  },
  {
    path: 'change-password',
    component: MantenimientoPersonaListComponent,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
