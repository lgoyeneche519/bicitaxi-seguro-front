import React, {
  FormEvent,
  useEffect,
  useState,
  ChangeEvent,
} from "react";
import { Vehiculo } from "../types";

// Usamos la misma base para todo.
// Si tienes .env con VITE_API_BASE_URL, la toma de ahí.
// Si no, usa el valor por defecto.
const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3001/api/v1";

type FormState = {
  placa: string;
  modelo: string;
  // lo manejamos como string de fecha (yyyy-mm-dd)
  revision_vence: string;
};

export default function VehiclesPage() {
  const [form, setForm] = useState<FormState>({
    placa: "",
    modelo: "",
    revision_vence: "",
  });

  const [vehicles, setVehicles] = useState<Vehiculo[]>([]);
  const [loading, setLoading] = useState(false);

  // ---- handlers de formulario ----
  const handleChange =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const resp = await fetch(`${API_BASE}/vehicles`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          placa: form.placa.trim(),
          modelo: form.modelo.trim(),
          // el backend espera "revision_vence"
          revision_vence: form.revision_vence || null,
          activo: true,
        }),
      });

      if (!resp.ok) {
        let message = "No se pudo registrar el vehículo";

        try {
          const data = (await resp.json()) as any;
          if (data?.message) message = data.message;
          else if (data?.error) message = data.error;
        } catch {
          // si no hay JSON, dejamos el mensaje genérico
        }

        throw new Error(message);
      }

      // si todo bien, añadimos el vehículo nuevo a la tabla
      const nuevo = (await resp.json()) as Vehiculo;
      setVehicles((prev) => [...prev, nuevo]);

      // limpiar formulario
      setForm({
        placa: "",
        modelo: "",
        revision_vence: "",
      });
    } catch (err: any) {
      console.error("Error registrando vehículo:", err);
      alert(err?.message || "No se pudo registrar el vehículo");
    } finally {
      setLoading(false);
    }
  };

  // ---- carga inicial de vehículos ----
  const loadVehicles = async () => {
    try {
      const resp = await fetch(`${API_BASE}/vehicles`);
      const data = (await resp.json()) as Vehiculo[];
      setVehicles(data);
    } catch (err) {
      console.error("Error cargando vehículos:", err);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  // ---- render ----
  return (
    <div className="page">
      <h1>BiciTaxi Seguro / Vehículos</h1>

      <section className="card">
        <h2>Registrar vehículo</h2>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Placa</label>
            <input
              value={form.placa}
              onChange={handleChange("placa")}
              placeholder="ABC123"
              required
            />
          </div>

          <div className="form-row">
            <label>Modelo</label>
            <input
              value={form.modelo}
              onChange={handleChange("modelo")}
              placeholder="Bicitaxi 2024"
              required
            />
          </div>

          <div className="form-row">
            <label>Revisión vence</label>
            <input
              type="date"
              value={form.revision_vence || ""}
              onChange={handleChange("revision_vence")}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Guardar vehículo"}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Vehículos registrados</h2>

        {vehicles.length === 0 ? (
          <p>No hay vehículos registrados.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Placa</th>
                <th>Modelo</th>
                <th>Revisión vence</th>
                <th>Activo</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => {
                const fecha = v.revision_vence
                  ? new Date(v.revision_vence).toLocaleDateString("es-CO")
                  : "-";

                return (
                  <tr key={v.id}>
                    <td>{v.placa}</td>
                    <td>{v.modelo}</td>
                    <td>{fecha}</td>
                    <td>{v.activo ? "Sí" : "No"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
