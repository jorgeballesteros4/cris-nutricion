import { useState } from 'react';
import { X, Lock, LogIn } from 'lucide-react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}/api`;

export default function LoginModal({ onCerrar, onLoginExitoso }) {
  const [email, setEmail] = useState('cris@nutricion.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function manejarEnvio(e) {
    e.preventDefault(); // Evita que la página se recargue sola
    setError('');
    setCargando(true);

    try {
      // Enviamos el correo y clave al mesero (Backend)
      const respuesta = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setError(datos.mensaje || 'No se pudo iniciar sesión.');
        setCargando(false);
        return;
      }

      // ¡Éxito! Le entregamos la manilla VIP (token) a App.jsx
      onLoginExitoso(datos.token, datos.usuario);
    } catch (err) {
      setError('No se pudo conectar con el servidor. Revisa que el Backend esté encendido.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <button className="modal-close" onClick={onCerrar} title="Cerrar">
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div
            className="card-icon"
            style={{ margin: '0 auto 12px', borderRadius: '50%' }}
          >
            <Lock size={22} />
          </div>
          <h2 style={{ fontSize: '2rem', color: 'var(--olive-dark)' }}>
            Acceso Profesional
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Panel privado de historias clínicas y planes nutricionales
          </p>
        </div>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={manejarEnvio}>
          <div className="form-group">
            <label>Correo electrónico</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="cris@nutricion.com"
            />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: 8 }}
            disabled={cargando}
          >
            <LogIn size={18} />
            {cargando ? 'Verificando...' : 'Entrar al consultorio'}
          </button>
        </form>
      </div>
    </div>
  );
}