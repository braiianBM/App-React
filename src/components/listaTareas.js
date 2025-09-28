import React, { useState } from "react";

function ListaTareas() {
  const [listaDeTareas, setListaDeTareas] = useState([]);
  const [tareaActual, setTareaActual] = useState("");
  
  const manejarCambioInput = (evento) => {
    setTareaActual(evento.target.value);
  };

  const agregarTarea = () => {
    if (tareaActual.trim() === "") return;
    setListaDeTareas([...listaDeTareas, tareaActual]);
    setTareaActual("");
  };

  const eliminarTarea = (posicion) => {
    const listaFiltrada = listaDeTareas.filter(
      (tarea, indice) => indice !== posicion
    );
    setListaDeTareas(listaFiltrada);
  };

  return (
    <div>
      <h1>Lista de Tareas</h1>
      <input
        value={tareaActual}
        onChange={manejarCambioInput}
        placeholder="Escribe una tarea..."
      />
      <button onClick={agregarTarea}>Agregar</button>
      {listaDeTareas.length === 0 ? (
        <p>No hay tareas cargadas ✅</p>
      ) : (
        <ul>
          {listaDeTareas.map((tarea, indice) => (
            <li key={indice}>
              {tarea} <button onClick={() => eliminarTarea(indice)}>❌</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaTareas;
