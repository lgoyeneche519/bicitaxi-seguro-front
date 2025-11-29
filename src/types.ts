export interface Vehiculo {
  id: string;
  placa: string;
  modelo: string;
  revision_vence: string | null;
  activo: boolean;
}

export interface CrearVehiculoDTO {
  placa: string;
  modelo: string;
  revision_vence: string | null;   
  activo?: boolean;                
}
