import { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  FileDown,
  Pencil,
  Trash2,
  LogOut,
  X,
  Save,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import { exportarDietaAWord } from '../utils/exportarWord';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}/api/pacientes`;

const FORMULARIO_VACIO = {
  nombre: '',
  telefono: '',
  edad: '',
  peso: '',
  estatura: '',
  objetivo: '',
  alergias: 'Ninguna',
  notasClinicas: '',
  dieta: {
    desayuno: '',
    mediaManana: '',
    almuerzo: '',
    mediaTarde: '',
    cena: '',
    recomendaciones: '',
  },
};

export default function PanelCristina({ token, usuario, onCerrarSesion, onVerWebPublica }) {
  const [pacientes, setPacientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Control del formulario modal (para crear o editar un paciente)
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [form, setForm] = useState(FORMULARIO_VACIO);
  const [guardando, setGuardando] = useState(false);

  // 1. LEER (GET): Al abrir el panel, traemos todos los pacientes desde MongoDB
  async function cargarPacientes() {
    setCargando(true);
    setError('');
    try {
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        onCerrarSesion();
        return;
      }

      const datos = await res.json();
      setPacientes(datos);
    } catch (err) {
      setError('No se pudo cargar el historial. Revisa que el servidor Backend esté corriendo.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarPacientes();
  }, []);

  // Abrir ventana limpia para crear paciente nuevo
  function abrirNuevoPaciente() {
    setEditandoId(null);
    setForm(FORMULARIO_VACIO);
    setModalAbierto(true);
  }

  // Abrir ventana cargada con los datos de un paciente existente para editarlo
  function abrirEditarPaciente(p) {
    setEditandoId(p._id);
    setForm({
      nombre: p.nombre || '',
      telefono: p.telefono || '',
      edad: p.edad || '',
      peso: p.peso || '',
      estatura: p.estatura || '',
      objetivo: p.objetivo || '',
      alergias: p.alergias || 'Ninguna',
      notasClinicas: p.notasClinicas || '',
      dieta: {
        desayuno: p.dieta?.desayuno || '',
        mediaManana: p.dieta?.mediaManana || '',
        almuerzo: p.dieta?.almuerzo || '',
        mediaTarde: p.dieta?.mediaTarde || '',
        cena: p.dieta?.cena || '',
        recomendaciones: p.dieta?.recomendaciones || '',
      },
    });
    setModalAbierto(true);
  }

  // Actualizar campos dentro de la sección de dieta
  function cambiarCampoDieta(campo, valor) {
    setForm({
      ...form,
      dieta: { ...form.dieta, [campo]: valor },
    });
  }

  // 2 y 3. CREAR (POST) o ACTUALIZAR (PUT) en MongoDB
  async function guardarPaciente(e) {
    e.preventDefault();
    setGuardando(true);
    setError('');

    const cuerpo = {
      ...form,
      edad: Number(form.edad),
      peso: Number(form.peso),
      estatura: Number(form.estatura),
    };

    const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;
    const metodo = editandoId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: metodo,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cuerpo),
      });

      if (!res.ok) {
        const datosError = await res.json();
        throw new Error(datosError.mensaje || 'Error al guardar paciente');
      }

      setModalAbierto(false);
      await cargarPacientes(); // Recargamos la lista actualizada
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  // 4. ELIMINAR (DELETE) un paciente
  async function eliminarPaciente(id, nombre) {
    const seguro = window.confirm(`¿Segura que deseas eliminar el historial de ${nombre}?`);
    if (!seguro) return;

    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      await cargarPacientes();
    } catch (err) {
      setError('No se pudo eliminar el paciente.');
    }
  }

  // Filtro instantáneo por nombre u objetivo
  const pacientesFiltrados = pacientes.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.objetivo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-cream)' }}>
      {/* ENCABEZADO DEL CONSULTORIO */}
      <header className="panel-header">
        <div className="container panel-header-inner">
          <div>
            <span style={{ fontSize: '0.75rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: '#d7b892' }}>
              Consultorio Digital Privado
            </span>
            <h1 style={{ fontSize: '1.8rem', color: '#fff' }}>
              Hola, {usuario?.nombre || 'Cristina Gómez'}
            </h1>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              className="btn btn-sm"
              style={{ background: 'rgba(255,255,255,0.14)', color: '#fff' }}
              onClick={onVerWebPublica}
            >
              <ExternalLink size={15} /> Ver página pública
            </button>
            <button
              className="btn btn-sm"
              style={{ background: 'var(--gold)', color: '#fff' }}
              onClick={onCerrarSesion}
            >
              <LogOut size={15} /> Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {/* BARRA DE BÚSQUEDA Y BOTÓN NUEVO PACIENTE */}
        <div className="panel-toolbar">
          <div className="search-box">
            <Search size={18} color="#6b645e" />
            <input
              type="text"
              placeholder="Buscar paciente por nombre u objetivo..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <button className="btn btn-primary" onClick={abrirNuevoPaciente}>
            <Plus size={18} /> Nuevo paciente y dieta
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {/* LISTADO DE PACIENTES */}
        {cargando ? (
          <p style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)' }}>
            Cargando historias clínicas desde MongoDB...
          </p>
        ) : pacientesFiltrados.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
            <UserCheck size={40} color="#b58e63" style={{ marginBottom: 12 }} />
            <h3>No hay pacientes registrados aún</h3>
            <p style={{ marginBottom: 20 }}>
              Crea la primera historia clínica y su plan nutricional para probar la descarga en Word.
            </p>
            <button className="btn btn-primary" onClick={abrirNuevoPaciente}>
              <Plus size={18} /> Registrar primer paciente
            </button>
          </div>
        ) : (
          <div className="patients-grid">
            {pacientesFiltrados.map((p) => {
              const alturaM = p.estatura > 0 ? p.estatura / 100 : 1;
              const imc = (p.peso / (alturaM * alturaM)).toFixed(1);

              return (
                <div className="patient-card" key={p._id}>
                  <div className="patient-top">
                    <div>
                      <h3 style={{ fontSize: '1.55rem', color: 'var(--olive-dark)' }}>
                        {p.nombre}
                      </h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--gold)', fontWeight: 600 }}>
                        {p.objetivo}
                      </p>
                    </div>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {new Date(p.updatedAt).toLocaleDateString('es-CO')}
                    </span>
                  </div>

                  <div className="patient-stats">
                    <span className="stat-chip">{p.edad} años</span>
                    <span className="stat-chip">{p.peso} kg</span>
                    <span className="stat-chip">{p.estatura} cm</span>
                    <span className="stat-chip">IMC {imc}</span>
                  </div>

                  <div className="diet-preview">
                    <strong>Alergias:</strong> {p.alergias || 'Ninguna'}
                    <br />
                    <strong>Desayuno:</strong>{' '}
                    {p.dieta?.desayuno
                      ? p.dieta.desayuno.slice(0, 80) + (p.dieta.desayuno.length > 80 ? '...' : '')
                      : 'Sin asignar todavía'}
                  </div>

                  <div className="patient-actions">
                    <button
                      className="btn btn-gold btn-sm"
                      onClick={() => exportarDietaAWord(p)}
                      title="Descargar plan en Microsoft Word"
                    >
                      <FileDown size={15} /> Descargar Word
                    </button>

                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => abrirEditarPaciente(p)}
                    >
                      <Pencil size={15} /> Editar
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminarPaciente(p._id, p.nombre)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* VENTANA MODAL PARA CREAR / EDITAR PACIENTE Y SU DIETA */}
      {modalAbierto && (
        <div className="modal-backdrop">
          <div className="modal-box modal-wide">
            <button className="modal-close" onClick={() => setModalAbierto(false)}>
              <X size={18} />
            </button>

            <h2 style={{ fontSize: '2rem', color: 'var(--olive-dark)', marginBottom: 4 }}>
              {editandoId ? 'Editar historia clínica y dieta' : 'Nuevo paciente'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 20 }}>
              Toda esta información se guarda en MongoDB y se usará para generar el Word imprimible.
            </p>

            <form onSubmit={guardarPaciente}>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--gold)', marginBottom: 12 }}>
                1. Datos clínicos del paciente
              </h3>

              <div className="form-row">
                <div className="form-group">
                  <label>Nombre completo *</label>
                  <input
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    placeholder="Ej: Laura Martínez"
                  />
                </div>
                <div className="form-group">
                  <label>Teléfono / WhatsApp</label>
                  <input
                    type="text"
                    value={form.telefono}
                    onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                    placeholder="Ej: 300 123 4567"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Edad (años) *</label>
                  <input
                    type="number"
                    required
                    value={form.edad}
                    onChange={(e) => setForm({ ...form, edad: e.target.value })}
                    placeholder="28"
                  />
                </div>
                <div className="form-group">
                  <label>Peso (kg) *</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={form.peso}
                    onChange={(e) => setForm({ ...form, peso: e.target.value })}
                    placeholder="64.5"
                  />
                </div>
                <div className="form-group">
                  <label>Estatura (cm) *</label>
                  <input
                    type="number"
                    required
                    value={form.estatura}
                    onChange={(e) => setForm({ ...form, estatura: e.target.value })}
                    placeholder="165"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Objetivo principal *</label>
                  <input
                    type="text"
                    required
                    value={form.objetivo}
                    onChange={(e) => setForm({ ...form, objetivo: e.target.value })}
                    placeholder="Ej: Mejorar energía y ganar masa muscular"
                  />
                </div>
                <div className="form-group">
                  <label>Alergias o intolerancias</label>
                  <input
                    type="text"
                    value={form.alergias}
                    onChange={(e) => setForm({ ...form, alergias: e.target.value })}
                    placeholder="Ej: Lactosa, maní o Ninguna"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Notas clínicas privadas (solo visibles para ti, no salen en el Word)</label>
                <textarea
                  rows="2"
                  value={form.notasClinicas}
                  onChange={(e) => setForm({ ...form, notasClinicas: e.target.value })}
                  placeholder="Observaciones de consulta, sueño, estrés, exámenes..."
                />
              </div>

              <h3 style={{ fontSize: '1.3rem', color: 'var(--gold)', margin: '22px 0 12px' }}>
                2. Plan nutricional (se exporta al archivo Word)
              </h3>

              <div className="form-group">
                <label>Desayuno</label>
                <textarea
                  rows="2"
                  value={form.dieta.desayuno}
                  onChange={(e) => cambiarCampoDieta('desayuno', e.target.value)}
                  placeholder="Ej: 2 huevos revueltos con espinaca, 1 arepa pequeña de maíz, café sin azúcar."
                />
              </div>

              <div className="form-group">
                <label>Media Mañana</label>
                <textarea
                  rows="2"
                  value={form.dieta.mediaManana}
                  onChange={(e) => cambiarCampoDieta('mediaManana', e.target.value)}
                  placeholder="Ej: 1 porción de fruta fresca + un puñado de almendras."
                />
              </div>

              <div className="form-group">
                <label>Almuerzo</label>
                <textarea
                  rows="2"
                  value={form.dieta.almuerzo}
                  onChange={(e) => cambiarCampoDieta('almuerzo', e.target.value)}
                  placeholder="Ej: 150 g de pechuga a la plancha, medio plato de ensalada con aguacate, 1 porción de arroz integral."
                />
              </div>

              <div className="form-group">
                <label>Media Tarde</label>
                <textarea
                  rows="2"
                  value={form.dieta.mediaTarde}
                  onChange={(e) => cambiarCampoDieta('mediaTarde', e.target.value)}
                  placeholder="Ej: Yogur griego natural sin azúcar con semillas de chía."
                />
              </div>

              <div className="form-group">
                <label>Cena</label>
                <textarea
                  rows="2"
                  value={form.dieta.cena}
                  onChange={(e) => cambiarCampoDieta('cena', e.target.value)}
                  placeholder="Ej: Filete de salmón o atún con vegetales salteados al vapor."
                />
              </div>

              <div className="form-group">
                <label>Recomendaciones y hábitos</label>
                <textarea
                  rows="2"
                  value={form.dieta.recomendaciones}
                  onChange={(e) => cambiarCampoDieta('recomendaciones', e.target.value)}
                  placeholder="Ej: Tomar 2 litros de agua al día, masticar despacio, cenar 2 horas antes de dormir."
                />
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 20 }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setModalAbierto(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary" disabled={guardando}>
                  <Save size={17} />
                  {guardando ? 'Guardando...' : 'Guardar en historial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}