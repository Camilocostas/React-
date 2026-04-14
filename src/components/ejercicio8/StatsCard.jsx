// Componente reutilizable — recibe numero, label y color como props
function StatsCard({ numero, label, color }) {
  return (
    <div
      className="stats-card"
      style={{ backgroundColor: color }}
      // El color de fondo viene como prop — así el mismo componente
      // sirve para la tarjeta morada (15) y la verde (30)
    >
      <span className="stats-card-numero">{numero}</span>
      <span className="stats-card-label">{label}</span>
    </div>
  )
}

export default StatsCard