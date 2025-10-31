import React from 'react';
import Tarea from './Tarea';

function ListaTareas({ tareas, eliminarTarea, editarTarea, toggleCompletada }) {
  return (
    <div className="card mt-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3 text-center">📋 Tus Tareas</h5>

        {tareas.length === 0 ? (
          <p className="text-muted text-center">No hay tareas registradas.</p>
        ) : (
          <ul className="list-group list-group-flush">
            {tareas.map((tarea, index) => (
              <Tarea
                key={index}
                tarea={tarea.texto}
                completada={tarea.completada}
                onDelete={() => eliminarTarea(index)}
                onEdit={(nuevoTexto) => editarTarea(index, nuevoTexto)}
                onToggleCompletada={() => toggleCompletada(index)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ListaTareas;