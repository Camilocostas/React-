// Recibe titulo y datos de la leyenda como props
// Así podemos reutilizarlo para las dos secciones de gráficos
function ChartSection({ titulo, leyenda }) {
  return (
    <div className="chart-section">
      <h3>{titulo}</h3>

      <div className="chart-pie">
        {/* conic-gradient en CSS simula el gráfico de torta */}
        <div className="pie"></div>
      </div>

      <div className="chart-legend">
        {/* Mapeamos la leyenda recibida como prop */}
        {leyenda.map((item) => (
          <div key={item.label} className="legend-item">
            <div
              className="legend-color"
              style={{ backgroundColor: item.color }}
            ></div>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ChartSection