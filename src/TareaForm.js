// src/TareaForm.js
import React, { useState } from 'react';

function TareaForm({ agregarTarea }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validaciones
    if (texto.trim() === "") {
      setError("⚠️ La tarea no puede estar vacía.");
      return;
    }
    if (texto.length > 50) {
      setError("⚠️ La tarea no puede tener más de 50 caracteres.");
      return;
    }

    // Si pasa las validaciones
    agregarTarea(texto);
    setTexto("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="input-group">
        <input
          type="text"
          className={`form-control ${error ? 'is-invalid' : ''}`}
          placeholder="Añadir tarea..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit" className="btn btn-success">
          Agregar
        </button>
      </div>

      {/* Mensaje de error */}
      {error && <div className="invalid-feedback d-block mt-1">{error}</div>}
    </form>
  );
}

export default TareaForm;