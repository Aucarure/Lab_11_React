import React, { useState } from 'react';

function Tarea({ tarea, onDelete, onEdit, completada, onToggleCompletada }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(tarea);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    onEdit(editedText);
    setIsEditing(false);
  };

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center">
        <input 
          type="checkbox" 
          checked={completada} 
          onChange={onToggleCompletada} 
          className="form-check-input me-2"
        />
        {isEditing ? (
          <input
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            className="form-control form-control-sm me-2"
            style={{ width: '250px' }}
          />
        ) : (
          <span className={completada ? "text-decoration-line-through" : ""}>
            {tarea}
          </span>
        )}
      </div>
      
      <div>
        {isEditing ? (
          <button 
            className="btn btn-success btn-sm ms-2" 
            onClick={handleSaveClick}
          >
            Guardar
          </button>
        ) : (
          <>
            <button 
              className="btn btn-primary btn-sm ms-2" 
              onClick={handleEditClick}
            >
              Editar
            </button>
            <button 
              className="btn btn-danger btn-sm ms-2" 
              onClick={onDelete}
            >
              Eliminar
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default Tarea;