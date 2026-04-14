import DashboardHeader from './DashboardHeader'
import ChartSection from './ChartSection'

// Datos de la leyenda — definidos aquí porque pertenecen al contenido
const leyendaStatus = [
  { label: 'Assigned',  color: '#66bb6a' },
  { label: 'In-repair', color: '#42a5f5' },
  { label: 'Ordered',   color: '#ab47bc' },
  { label: 'Pending',   color: '#ffca28' },
]

const leyendaCategory = [
  { label: 'Laptops',   color: '#66bb6a' },
  { label: 'Desktops',  color: '#42a5f5' },
  { label: 'Monitors',  color: '#ab47bc' },
  { label: 'Printers',  color: '#ffca28' },
]

function MainContent() {
  return (
    <div className="main-content8">
      <DashboardHeader />

      {/* Reutilizamos ChartSection dos veces con diferentes datos */}
      <ChartSection
        titulo="Statistics by Hardware Status"
        leyenda={leyendaStatus}
      />
      <ChartSection
        titulo="Statistics by Hardware Category"
        leyenda={leyendaCategory}
      />
    </div>
  )
}

export default MainContent