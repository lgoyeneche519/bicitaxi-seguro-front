import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type DemoRole = "pasajero" | "conductor" | "admin" | "movilidad";

const demoAccounts: Record<DemoRole, { email: string; label: string }> = {
  pasajero: { email: "pasajero@demo.com", label: "Pasajero" },
  conductor: { email: "conductor@demo.com", label: "Conductor" },
  admin: { email: "admin@demo.com", label: "Admin" },
  movilidad: { email: "movilidad@demo.com", label: "Movilidad" },
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [showDemo, setShowDemo] = useState(true);
  const [email, setEmail] = useState("tu@email.com");
  const [password, setPassword] = useState("********");
  const [loading, setLoading] = useState(false);

  const handleSelectDemo = (role: DemoRole) => {
    setEmail(demoAccounts[role].email);
    setPassword("demo123");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // Para el prototipo redirigimos al dashboard de pasajero
      navigate("/dashboard/pasajero");
    }, 600);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Icono redondo */}
        <div className="auth-icon">
          <span role="img" aria-label="bici-taxi">
            🚕
          </span>
        </div>

        <h1 className="auth-title">BiciTaxi Seguro</h1>
        <p className="auth-subtitle">Inicia sesión para continuar</p>

        {/* Cuentas demo */}
        <section className="auth-section auth-section-demo">
          <header className="auth-section-header">
            <span>Acceso rápido - Cuentas demo:</span>
          </header>

          {showDemo && (
            <div className="demo-grid">
              <button
                type="button"
                className="demo-card pasajero"
                onClick={() => handleSelectDemo("pasajero")}
              >
                <div className="demo-icon">🧍‍♀️</div>
                <div className="demo-label">Pasajero</div>
              </button>

              <button
                type="button"
                className="demo-card conductor"
                onClick={() => handleSelectDemo("conductor")}
              >
                <div className="demo-icon">🛵</div>
                <div className="demo-label">Conductor</div>
              </button>

              <button
                type="button"
                className="demo-card admin"
                onClick={() => handleSelectDemo("admin")}
              >
                <div className="demo-icon">🛠️</div>
                <div className="demo-label">Admin</div>
              </button>

              <button
                type="button"
                className="demo-card movilidad"
                onClick={() => handleSelectDemo("movilidad")}
              >
                <div className="demo-icon">🏛️</div>
                <div className="demo-label">Movilidad</div>
              </button>
            </div>
          )}

          <button
            type="button"
            className="link-ghost"
            onClick={() => setShowDemo((v) => !v)}
          >
            {showDemo ? "Ocultar cuentas demo" : "Mostrar cuentas demo"}
          </button>
        </section>

        {/* Formulario */}
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field-label">
            Correo electrónico
            <input
              type="email"
              className="field-input"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="field-label">
            Contraseña
            <input
              type="password"
              className="field-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button
            type="submit"
            className="btn-primary btn-full"
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        {/* Registro / link doc */}
        <div className="auth-footer">
          <p>
            ¿No tienes cuenta?{" "}
            <Link to="/register" className="link-strong">
              Regístrate
            </Link>
          </p>

          <div className="small-divider" />

          <div className="auth-footer-secondary">
            <span className="badge-soft">Transporte seguro y regulado</span>
          </div>

          <button type="button" className="btn-outline btn-full small-mt">
            ⬇ Ver documentación de pantallas
          </button>
        </div>
      </div>
    </div>
  );
}
