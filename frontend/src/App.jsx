import { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginModal from './components/LoginModal';
import PanelCristina from './components/PanelCristina';

export default function App() {
  // Revisamos si Cristina ya tenía su sesión guardada en el navegador
  const [token, setToken] = useState(localStorage.getItem('cris_token') || '');
  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem('cris_usuario');
    return guardado ? JSON.parse(guardado) : null;
  });

  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [vista, setVista] = useState(token ? 'panel' : 'publica');

  function manejarLoginExitoso(nuevoToken, nuevoUsuario) {
    localStorage.setItem('cris_token', nuevoToken);
    localStorage.setItem('cris_usuario', JSON.stringify(nuevoUsuario));
    setToken(nuevoToken);
    setUsuario(nuevoUsuario);
    setMostrarLogin(false);
    setVista('panel'); // La llevamos directo al consultorio
  }

  function manejarCerrarSesion() {
    localStorage.removeItem('cris_token');
    localStorage.removeItem('cris_usuario');
    setToken('');
    setUsuario(null);
    setVista('publica');
  }

  // Si ya inició sesión y está en el panel, mostramos su consultorio privado
  if (token && vista === 'panel') {
    return (
      <PanelCristina
        token={token}
        usuario={usuario}
        onCerrarSesion={manejarCerrarSesion}
        onVerWebPublica={() => setVista('publica')}
      />
    );
  }

  // Si no, mostramos la página pública (y si tiene sesión activa, el botón entra directo)
  return (
    <>
      <LandingPage
        onAbrirLogin={() => {
          if (token) {
            setVista('panel');
          } else {
            setMostrarLogin(true);
          }
        }}
      />

      {mostrarLogin && (
        <LoginModal
          onCerrar={() => setMostrarLogin(false)}
          onLoginExitoso={manejarLoginExitoso}
        />
      )}
    </>
  );
}