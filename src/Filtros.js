import React, { useState } from 'react';

function Filtros({ filtrarTareas }) {
  const [filtroActivo, setFiltroActivo] = useState("Todas");

  const handleFiltroClick = (filtro) => {
    setFiltroActivo(filtro);
    filtrarTareas(filtro);
  };

  return (
    <div className="d-flex justify-content-center gap-2 mt-3">
      <button
        className={`btn ${filtroActivo === "Todas" ? "btn-primary" : "btn-outline-primary"}`}
        onClick={() => handleFiltroClick("Todas")}
      >
        Todas
      </button>
      <button
        className={`btn ${filtroActivo === "Pendientes" ? "btn-warning" : "btn-outline-warning"}`}
        onClick={() => handleFiltroClick("Pendientes")}
      >
        Pendientes
      </button>
      <button
        className={`btn ${filtroActivo === "Completadas" ? "btn-success" : "btn-outline-success"}`}
        onClick={() => handleFiltroClick("Completadas")}
      >
        Completadas
      </button>
    </div>
  );
}

export default Filtros;