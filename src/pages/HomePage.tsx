// src/pages/HomePage.tsx
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="page">
      <h1>Bicitaxi Seguro</h1>
      <p>Demo rápida conectada al backend en Neon.</p>

      <div className="card">
        <h2>Módulos disponibles</h2>
        <ul>
          <li>Gestión de vehículos</li>
        </ul>
        <Link to="/vehicles">Ir a vehículos</Link>
      </div>
    </div>
  );
}
