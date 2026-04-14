// Recibe el array de continentes, el tab activo y la función para cambiar
function Tabs({ continentes, tabActivo, onCambiar }) {
  return (
    <div className="tabs">

      {continentes.map((continente, index) => (
        // Usamos un Fragment con key porque cada tab tiene DOS elementos:
        // el span del tab y el separador |
        // Fragment es como <> pero acepta la prop key
        <span key={continente.id}>

          <span
            className={`tab ${tabActivo.id === continente.id ? 'activo' : ''}`}
            // Si este tab es el activo → agrega clase 'activo'
            onClick={() => onCambiar(continente)}
            // Al hacer clic avisa al padre qué continente se seleccionó
          >
            {continente.nombre}
          </span>

          {/* Muestra el separador | después de cada tab EXCEPTO el último */}
          {index < continentes.length - 1 && (
            <span className="tab-separador"> | </span>
          )}
          {/* El && es renderizado condicional:
              si la condición es true → muestra el elemento
              si es false → no muestra nada */}

        </span>
      ))}

    </div>
  )
}

export default Tabs