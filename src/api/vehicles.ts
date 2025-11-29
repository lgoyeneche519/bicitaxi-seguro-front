import { api } from "./client";
import type { Vehiculo } from "../types";

export async function listarVehiculos() {
  const res = await api.get<Vehiculo[]>("/vehicles");
  return res.data;
}

export async function crearVehiculo(
  data: Omit<Vehiculo, "id">
) {
  const res = await api.post<Vehiculo>("/vehicles", {
    placa: data.placa,
    modelo: data.modelo,
    revision_vence: data.revision_vence || null,
    activo: data.activo ?? true,
  });

  return res.data;
}
