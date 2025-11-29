import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("Juan Pérez");
  const [email, setEmail] = useState("tu@email.com");
  const [phone, setPhone] = useState("300 123 4567");
  const [accountType, setAccountType] = useState("pasajero");
  const [password, setPassword] = useState("********");
  const [confirm, setConfirm] = useState("********");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // aquí podrías validar contraseñas, etc.
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // solo redirigimos al login
      navigate("/login");
    }, 800);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">
          <span role="img" aria-label="bici-taxi">
            🚕
          </span>
        </div>

        <h1 className="auth-title">Crear cuenta</h1>
        <p className="auth-subtitle">Únete a BiciTaxi Seguro</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field-label">
            Nombre completo
            <input
              className="field-input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </label>

          <label className="field-label">
            Correo electrónico
            <input
              type="email"
              className="field-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="field-label">
            Teléfono
            <input
              className="field-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </label>

          <label className="field-label">
            Tipo de cuenta
            <select
              className="field-input"
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
            >
              <option value="pasajero">Usuario / Pasajero</option>
              <option value="conductor">Conductor</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <label className="field-label">
            Contraseña
            <input
              type="password"
              className="field-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <label className="field-label">
            Confirmar contraseña
            <input
              type="password"
              className="field-input"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </label>

          <button
            type="submit"
            className="btn-primary btn-full"
            disabled={loading}
          >
            {loading ? "Creando cuenta..." : "Registrarse"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="link-strong">
              Inicia sesión
            </Link>
          </p>

          <button type="button" className="btn-outline btn-full small-mt">
            ⬇ Ver documentación de pantallas
          </button>
        </div>
      </div>
    </div>
  );
}
