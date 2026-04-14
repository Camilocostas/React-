import StatsCard from './StatsCard'

function DashboardHeader() {
  return (
    <div className="dashboard-header">
      <h1>Dashboard</h1>

      <div className="stats-cards">
        {/* Reutilizamos StatsCard dos veces con diferentes props */}
        <StatsCard numero="15" label="Requests Proc..." color="#ab47bc" />
        <StatsCard numero="30" label="Licenses Issued" color="#66bb6a" />
      </div>
    </div>
  )
}

export default DashboardHeader