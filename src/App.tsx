import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VehiclesPage from "./pages/VehiclesPage";
import PassengerTripsPage from "./pages/PassengerTripsPage";

import "./App.css";

function App() {
  const { user, logout } = useAuth();

  return (
    <BrowserRouter>
      <div className="app-layout">
        <header className="header">
          <span className="logo">BiciTaxi Seguro</span>

          <nav>
            <Link to="/vehicles">Vehículos</Link>
            <Link to="/trips">Viajes</Link>

            {!user && (
              <>
                <Link to="/login">Ingresar</Link>
                <Link to="/register">Registrarse</Link>
              </>
            )}

            {user && (
              <>
                <span className="user-label">{user.name}</span>
                <button
                  type="button"
                  className="logout-btn"
                  onClick={logout}
                >
                  Salir
                </button>
              </>
            )}
          </nav>
        </header>

        <main className="main">
          <Routes>
            {/* Página inicial → Vehículos */}
            <Route path="/" element={<Navigate to="/vehicles" />} />

            <Route path="/vehicles" element={<VehiclesPage />} />
            <Route path="/trips" element={<PassengerTripsPage />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Más rutas después (dashboard pasajero, conductor, etc.) */}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;