export class PersonaDto {
    id: number = 0;
    idTipoDocumento: number = 0;
    idPersonaTipo: number = 0;
    idTipoSexo: number = 0;
    idTipoSangre: number = 0;
    nombres: string | null = "";
    apellidoPaterno: string | null = "";
    apellidoMaterno: string | null = "";
    direccion: string | null = "";
    telefono: string | null = "";
    userCreate: number = 0;
    userUpdate: number | null = 0;
    dateCreated: string | null = "";
    dateUpdate: string | null = "";
}
