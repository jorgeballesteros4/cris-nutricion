import { useState } from 'react';
import {
  Leaf,
  Heart,
  Sparkles,
  Lock,
  MessageCircle,
  CheckCircle2,
  BookOpen,
  Calculator,
  Calendar,
} from 'lucide-react';

// Enlace real de WhatsApp del perfil de Cristina Gómez
const WHATSAPP_URL = 'https://wa.me/message/GCEDPL6HN2BPN1';

export default function LandingPage({ onAbrirLogin }) {
  // Estados de React para la calculadora rápida de bienestar
  const [peso, setPeso] = useState(65);
  const [estatura, setEstatura] = useState(165);

  // Cálculos automáticos en tiempo real
  const alturaMetros = estatura > 0 ? estatura / 100 : 1;
  const imc = peso > 0 ? (peso / (alturaMetros * alturaMetros)).toFixed(1) : '0.0';
  const aguaLitros = peso > 0 ? ((peso * 35) / 1000).toFixed(1) : '0.0';

  return (
    <div>
      {/* BARRA SUPERIOR */}
      <header className="navbar">
        <div className="nav-inner">
          <div className="brand">
            <span className="brand-name">Cristina Gómez</span>
            <span className="brand-sub">Nutrición Clínica Funcional</span>
          </div>

          <nav className="nav-links">
            <a href="#filosofia">Enfoque</a>
            <a href="#servicios">Consultas</a>
            <a href="#calculadora">Calculadora</a>
            <a href="#recetarios">Recetarios</a>
          </nav>

          <button className="btn btn-outline btn-sm" onClick={onAbrirLogin}>
            <Lock size={15} /> Acceso Profesional
          </button>
        </div>
      </header>

      {/* PORTADA PRINCIPAL */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="section-tag">
              <Leaf size={15} /> Nutricionista y Dietista
            </span>
            <h1>
              Para que cuidar tu salud <em>vuelva a ser posible</em>
            </h1>
            <p className="hero-text">
              Nutrición basada en evidencia y hábitos sostenibles pensados para tu
              vida real. Sin dietas imposibles, sin culpas y con acompañamiento
              clínico personalizado.
            </p>

            <div className="hero-actions">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={18} /> Agendar consulta por WhatsApp
              </a>
              <a href="#calculadora" className="btn btn-outline">
                <Calculator size={18} /> Probar calculadora gratis
              </a>
            </div>

            <div className="hero-badges">
              <span><CheckCircle2 size={16} /> Nutrición basada en evidencia</span>
              <span><CheckCircle2 size={16} /> Hábitos sostenibles</span>
              <span><CheckCircle2 size={16} /> Seguimiento real</span>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-header">
              <div className="avatar-circle">CG</div>
              <div>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--olive-dark)' }}>
                  Cris Gómez
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  @crisgomez.nutricion · Nutrición Clínica Funcional
                </p>
              </div>
            </div>
            <ul className="pillar-list">
              <li>
                <Heart size={18} color="#b58e63" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Planes 100% adaptados a ti:</strong> gustos, horarios, presupuesto y descanso.</span>
              </li>
              <li>
                <Sparkles size={18} color="#b58e63" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Salud muscular y descanso:</strong> cuidamos tus músculos, tu energía diaria y tu relación con la comida.</span>
              </li>
              <li>
                <Calendar size={18} color="#b58e63" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Historial digital y plan descargable:</strong> cada consulta queda registrada y recibes tu guía lista para usar.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="section">
        <div className="container">
          <span className="section-tag">¿Cómo trabajamos juntos?</span>
          <h2 className="section-title">Acompañamiento real, paso a paso</h2>
          <p className="section-desc">
            Más que entregarte una hoja estricta, construimos una estrategia clara
            para que disfrutes comer bien todos los días.
          </p>

          <div className="cards-3" id="filosofia">
            <div className="card">
              <div className="card-icon"><Leaf size={22} /></div>
              <h3>Valoración Clínica Funcional</h3>
              <p>
                Revisamos tu historia médica, hábitos de sueño, nivel de estrés,
                composición corporal y objetivos reales antes de diseñar tu plan.
              </p>
            </div>
            <div className="card">
              <div className="card-icon"><Heart size={22} /></div>
              <h3>Plan Nutricional Flexible</h3>
              <p>
                Menús prácticos con alimentos reales y opciones intercambiables
                para que puedas cumplir incluso en días ocupados.
              </p>
            </div>
            <div className="card">
              <div className="card-icon"><Sparkles size={22} /></div>
              <h3>Seguimiento y Evolución</h3>
              <p>
                Medimos tus avances, ajustamos porciones según cómo te sientes y
                consolidamos hábitos que duren toda la vida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALCULADORA INTERACTIVA (React useState en acción) */}
      <section id="calculadora" className="section section-alt">
        <div className="container">
          <span className="section-tag">Herramienta interactiva</span>
          <h2 className="section-title">Calcula tu referencia de bienestar</h2>
          <p className="section-desc">
            Ingresa tu peso y estatura para obtener una referencia orientativa de
            tu IMC e hidratación diaria recomendada.
          </p>

          <div className="calc-box">
            <div>
              <div className="form-group">
                <label>Tu peso actual (kg)</label>
                <input
                  type="number"
                  min="30"
                  max="250"
                  value={peso}
                  onChange={(e) => setPeso(Number(e.target.value))}
                />
              </div>
              <div className="form-group">
                <label>Tu estatura (cm)</label>
                <input
                  type="number"
                  min="100"
                  max="230"
                  value={estatura}
                  onChange={(e) => setEstatura(Number(e.target.value))}
                />
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                * Estos valores son solo orientativos y no reemplazan una consulta nutricional personalizada.
              </p>
            </div>

            <div className="calc-result">
              <h3 style={{ fontSize: '1.7rem', color: '#fff' }}>Tu resumen orientativo</h3>
              <div className="calc-metrics">
                <div className="metric-tile">
                  <span className="metric-value">{imc}</span>
                  <span className="metric-label">Índice de Masa Corporal</span>
                </div>
                <div className="metric-tile">
                  <span className="metric-value">{aguaLitros} L</span>
                  <span className="metric-label">Agua sugerida / día</span>
                </div>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold"
                style={{ width: '100%' }}
              >
                Quiero mi plan personalizado
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRÓXIMAMENTE: RECETARIOS ONLINE (Fase 2) */}
      <section id="recetarios" className="section">
        <div className="container">
          <span className="section-tag"><BookOpen size={15} /> Muy pronto en línea</span>
          <h2 className="section-title">Tienda de Recetarios Saludables</h2>
          <p className="section-desc">
            Próximamente podrás adquirir guías digitales con recetas prácticas,
            deliciosas y balanceadas para tu día a día.
          </p>

          <div className="cards-3">
            <div className="card">
              <span className="recipe-badge">Próximamente</span>
              <h3>Desayunos con Energía</h3>
              <p>25 opciones rápidas altas en proteína y fibra listas en menos de 15 minutos.</p>
            </div>
            <div className="card">
              <span className="recipe-badge">Próximamente</span>
              <h3>Cenas para Dormir Mejor</h3>
              <p>Combinaciones ligeras diseñadas para favorecer el descanso y la digestión nocturna.</p>
            </div>
            <div className="card">
              <span className="recipe-badge">Próximamente</span>
              <h3>Snacks Reales sin Ultraprocesados</h3>
              <p>Ideas prácticas para llevar al trabajo o a la universidad sin pasar hambre.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PIE DE PÁGINA */}
      <footer className="footer">
        <div className="container">
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', marginBottom: 6 }}>
            Cristina Gómez · Nutrición Clínica Funcional
          </p>
          <p>Instagram: @crisgomez.nutricion · Plataforma desarrollada con React, Node.js y MongoDB</p>
        </div>
      </footer>
    </div>
  );
}