import React, { useState } from 'react';
import { Sparkles, Trash, Edit, Save, X, Clock, CheckCircle, Circle, TrendingUp, TrendingDown } from 'lucide-react';
import './App.css';

// 🎨 TareaForm - Mi versión personalizada
function TareaForm({ agregarTarea }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (texto.trim() === "") {
      setError("🚫 No puedes agregar una tarea vacía");
      setTimeout(() => setError(""), 3000);
      return;
    }
    if (texto.length > 80) {
      setError("📏 Máximo 80 caracteres permitidos");
      setTimeout(() => setError(""), 3000);
      return;
    }

    agregarTarea(texto);
    setTexto("");
    setError("");
  };

  return (
    <div className="form-section">
      <div className="input-container">
        <Sparkles size={20} className="sparkle-icon" />
        <input
          type="text"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            if (error) setError("");
          }}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="¿Qué necesitas hacer hoy?"
          className={`main-input ${error ? 'input-error' : ''}`}
          maxLength={100}
        />
        <button onClick={handleSubmit} className="add-btn">
          <Sparkles size={18} />
        </button>
      </div>
      
      <div className="input-footer">
        <span className="char-count">{texto.length}/80</span>
        {error && <span className="error-badge">{error}</span>}
      </div>
    </div>
  );
}

// 🎯 Componente Tarea Individual
function TareaItem({ tarea, index, onDelete, onEdit, onToggle }) {
  const [editando, setEditando] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(tarea.texto);

  const guardarEdicion = () => {
    if (nuevoTexto.trim() === "") {
      alert("🚫 La tarea no puede estar vacía");
      return;
    }
    if (nuevoTexto.length > 80) {
      alert("📏 Máximo 80 caracteres");
      return;
    }
    onEdit(index, nuevoTexto);
    setEditando(false);
  };

  const fechaFormato = new Date(tarea.fecha).toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className={`tarea-card ${tarea.completada ? 'tarea-completa' : ''}`}>
      <div className="tarea-left">
        <button onClick={() => onToggle(index)} className="check-btn">
          {tarea.completada ? 
            <CheckCircle size={22} color="#00ff88" /> : 
            <Circle size={22} color="#666" />
          }
        </button>

        {editando ? (
          <input
            type="text"
            value={nuevoTexto}
            onChange={(e) => setNuevoTexto(e.target.value)}
            className="edit-field"
            autoFocus
            maxLength={100}
          />
        ) : (
          <div className="tarea-info">
            <span className={`tarea-texto ${tarea.completada ? 'texto-tachado' : ''}`}>
              {tarea.texto}
            </span>
            <span className="tarea-fecha">
              <Clock size={12} /> {fechaFormato}
            </span>
          </div>
        )}
      </div>

      <div className="tarea-actions">
        {editando ? (
          <>
            <button onClick={guardarEdicion} className="btn-guardar">
              <Save size={16} />
            </button>
            <button onClick={() => setEditando(false)} className="btn-cancelar">
              <X size={16} />
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setEditando(true)} className="btn-editar">
              <Edit size={16} />
            </button>
            <button onClick={() => onDelete(index)} className="btn-eliminar">
              <Trash size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// 🔍 Filtros y Ordenación
function ControlPanel({ filtro, setFiltro, orden, setOrden }) {
  return (
    <div className="control-panel">
      <div className="filtros-group">
        <span className="label">Mostrar:</span>
        {['Todas', 'Pendientes', 'Completadas'].map(f => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={`filtro-btn ${filtro === f ? 'filtro-btn-active' : ''}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="orden-group">
        <span className="label">Ordenar:</span>
        <button
          onClick={() => setOrden('reciente')}
          className={`orden-btn ${orden === 'reciente' ? 'orden-btn-active' : ''}`}
        >
          <TrendingDown size={16} /> Recientes
        </button>
        <button
          onClick={() => setOrden('antiguo')}
          className={`orden-btn ${orden === 'antiguo' ? 'orden-btn-active' : ''}`}
        >
          <TrendingUp size={16} /> Antiguas
        </button>
      </div>
    </div>
  );
}

// 📊 Estadísticas
function Stats({ tareas }) {
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes = total - completadas;
  const progreso = total > 0 ? Math.round((completadas / total) * 100) : 0;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <div className="stat-info">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Total</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">⏳</div>
        <div className="stat-info">
          <span className="stat-number">{pendientes}</span>
          <span className="stat-label">Pendientes</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">✅</div>
        <div className="stat-info">
          <span className="stat-number">{completadas}</span>
          <span className="stat-label">Hechas</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🎯</div>
        <div className="stat-info">
          <span className="stat-number">{progreso}%</span>
          <span className="stat-label">Progreso</span>
        </div>
      </div>
    </div>
  );
}

// 📱 APP PRINCIPAL
function App() {
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState('Todas');
  const [orden, setOrden] = useState('reciente');

  const agregarTarea = (texto) => {
    const nueva = {
      texto,
      completada: false,
      fecha: new Date().toISOString()
    };
    setTareas([nueva, ...tareas]);
  };

  const eliminarTarea = (index) => {
    setTareas(tareas.filter((_, i) => i !== index));
  };

  const editarTarea = (index, nuevoTexto) => {
    const nuevas = [...tareas];
    nuevas[index].texto = nuevoTexto;
    setTareas(nuevas);
  };

  const toggleCompletada = (index) => {
    const nuevas = [...tareas];
    nuevas[index].completada = !nuevas[index].completada;
    setTareas(nuevas);
  };

  // Filtrar tareas
  let tareasFiltradas = tareas;
  if (filtro === 'Pendientes') {
    tareasFiltradas = tareas.filter(t => !t.completada);
  } else if (filtro === 'Completadas') {
    tareasFiltradas = tareas.filter(t => t.completada);
  }

  // Ordenar tareas
  tareasFiltradas = [...tareasFiltradas].sort((a, b) => {
    const fechaA = new Date(a.fecha).getTime();
    const fechaB = new Date(b.fecha).getTime();
    return orden === 'reciente' ? fechaB - fechaA : fechaA - fechaB;
  });

  return (
    <div className="app">
      <div className="background">
        <div className="circle1"></div>
        <div className="circle2"></div>
      </div>

      <div className="container">
        <header className="header">
          <h1 className="title">
            <Sparkles size={32} style={{ marginRight: '10px' }} />
            TaskMaster Pro
          </h1>
          <p className="subtitle">Tu productividad, tu estilo ✨</p>
        </header>

        <TareaForm agregarTarea={agregarTarea} />
        
        <Stats tareas={tareas} />
        
        <ControlPanel 
          filtro={filtro} 
          setFiltro={setFiltro}
          orden={orden}
          setOrden={setOrden}
        />

        <div className="list-container">
          {tareasFiltradas.length === 0 ? (
            <div className="empty-state">
              <Sparkles size={48} color="#555" />
              <p className="empty-text">
                {filtro === 'Todas' 
                  ? '¡Comienza agregando tu primera tarea!' 
                  : `No hay tareas ${filtro.toLowerCase()}`}
              </p>
            </div>
          ) : (
            tareasFiltradas.map((tarea, index) => (
              <TareaItem
                key={index}
                tarea={tarea}
                index={index}
                onDelete={eliminarTarea}
                onEdit={editarTarea}
                onToggle={toggleCompletada}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;