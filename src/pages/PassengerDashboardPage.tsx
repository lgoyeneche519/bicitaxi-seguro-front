import { FormEvent, useState } from "react";

type TripSummary = {
  distanceKm: number;
  timeMin: number;
  fare: number;
};

export default function PassengerDashboardPage() {
  const [tab, setTab] = useState<"solicitar" | "recompensas" | "historial">(
    "solicitar"
  );
  const [distance, setDistance] = useState(5);
  const [time, setTime] = useState(15);
  const [summary, setSummary] = useState<TripSummary | null>(null);

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    const base = 3500;
    const fare = base + distance * 1500 + time * 80;
    setSummary({
      distanceKm: distance,
      timeMin: time,
      fare,
    });
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>BiciTaxi Seguro</h1>
          <p>Bienvenido, Usuario Demo</p>
        </div>
        <div className="dashboard-user-info">
          <div className="rating-pill">
            ⭐ <span>5.0</span>
            <small>1 viajes</small>
          </div>
          <button className="btn-outline small">Salir</button>
        </div>
      </header>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={tab === "solicitar" ? "tab active" : "tab"}
          onClick={() => setTab("solicitar")}
        >
          Solicitar viaje
        </button>
        <button
          className={tab === "recompensas" ? "tab active" : "tab"}
          onClick={() => setTab("recompensas")}
        >
          Recompensas
        </button>
        <button
          className={tab === "historial" ? "tab active" : "tab"}
          onClick={() => setTab("historial")}
        >
          Historial
        </button>
      </div>

      {tab === "solicitar" && (
        <section className="dashboard-grid">
          {/* Columna izquierda: formulario */}
          <div className="card dashboard-card">
            <h2>Solicitar viaje</h2>
            <p className="muted">
              Selecciona origen y destino para calcular la tarifa.
            </p>

            <form className="trip-form" onSubmit={handleCalculate}>
              <div className="form-block">
                <h3>Origen</h3>
                <div className="trip-quick-buttons">
                  <button type="button" className="btn-chip">
                    Mi Casa
                  </button>
                  <button type="button" className="btn-chip">
                    Trabajo
                  </button>
                  <button type="button" className="btn-chip">
                    Universidad
                  </button>
                </div>
              </div>

              <div className="form-block">
                <h3>Destino</h3>
                <div className="trip-quick-buttons">
                  <button type="button" className="btn-chip">
                    Centro Comercial
                  </button>
                  <button type="button" className="btn-chip">
                    Hospital
                  </button>
                  <button type="button" className="btn-chip">
                    Estación
                  </button>
                </div>
              </div>

              <div className="form-row">
                <label className="field-label">
                  Distancia (km)
                  <input
                    type="number"
                    min={0}
                    step={0.1}
                    className="field-input"
                    value={distance}
                    onChange={(e) => setDistance(Number(e.target.value))}
                  />
                </label>

                <label className="field-label">
                  Tiempo (min)
                  <input
                    type="number"
                    min={0}
                    step={1}
                    className="field-input"
                    value={time}
                    onChange={(e) => setTime(Number(e.target.value))}
                  />
                </label>
              </div>

              <button type="submit" className="btn-primary btn-full">
                💲 Calcular tarifa
              </button>
            </form>
          </div>

          {/* Columna derecha: resumen */}
          <div className="card dashboard-card">
            <h2>Resumen del viaje</h2>
            {!summary ? (
              <div className="summary-empty">
                <div className="summary-icon">$</div>
                <p className="muted">
                  Calcula la tarifa para ver el resumen del viaje.
                </p>
              </div>
            ) : (
              <div className="summary-info">
                <p>
                  <strong>Distancia:</strong> {summary.distanceKm} km
                </p>
                <p>
                  <strong>Tiempo estimado:</strong> {summary.timeMin} min
                </p>
                <p className="summary-fare">
                  <span>Tarifa estimada</span>
                  <strong>
                    $
                    {summary.fare.toLocaleString("es-CO", {
                      maximumFractionDigits: 0,
                    })}
                  </strong>
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {tab === "recompensas" && (
        <section className="card dashboard-card">
          <h2>Recompensas</h2>
          <p className="muted">
            Aquí podrías mostrar puntos acumulados, descuentos en SITP/Metro,
            etc.
          </p>
        </section>
      )}

      {tab === "historial" && (
        <section className="card dashboard-card">
          <h2>Historial de viajes</h2>
          <p className="muted">
            En el prototipo podemos dejar un mensaje de “sin viajes aún” o unos
            viajes mock.
          </p>
        </section>
      )}
    </div>
  );
}
