import { useState, FormEvent, ChangeEvent } from "react";

interface TripForm {
  origin: string;
  destination: string;
  notes: string;
}

export default function PassengerTripsPage() {
  const [form, setForm] = useState<TripForm>({
    origin: "",
    destination: "",
    notes: "",
  });

  const handleChange =
    (field: keyof TripForm) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // MVP: solo mostramos un alert “bonito”
    alert(
      `Solicitud de viaje enviada:\n\nOrigen: ${form.origin}\nDestino: ${form.destination}`
    );

    setForm({
      origin: "",
      destination: "",
      notes: "",
    });
  };

  return (
    <div className="page">
      <h1>Solicitar viaje</h1>

      <section className="card">
        <h2>Nuevo viaje</h2>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Origen</label>
            <input
              value={form.origin}
              onChange={handleChange("origin")}
              placeholder="Mi casa - Calle 45 #12-34, Barrio Centro"
              required
            />
          </div>

          <div className="form-row">
            <label>Destino</label>
            <input
              value={form.destination}
              onChange={handleChange("destination")}
              placeholder="Centro Comercial - Cra 15 #93-30, Unicentro"
              required
            />
          </div>

          <div className="form-row">
            <label>Notas para el conductor</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={handleChange("notes")}
              placeholder="Por ejemplo: llevo maletas, prefiero ruta por la 7ma, etc."
            />
          </div>

          <button type="submit">Solicitar viaje</button>
        </form>
      </section>
    </div>
  );
}