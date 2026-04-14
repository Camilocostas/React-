import Header9 from './components/ejercicio9/Header9'
import Navbar9 from './components/ejercicio9/Navbar9'
import SidebarIzq from './components/ejercicio9/SidebarIzq'
import ArticleList from './components/ejercicio9/ArticleList'
import SidebarDer from './components/ejercicio9/SidebarDer'
import Footer9 from './components/ejercicio9/Footer9'
import './styles/ejercicio9.css'

function App() {
  return (
    <div className="pagina9">

      <Header9 />
      <Navbar9 />

      {/* cuerpo9 — flex pone las 3 columnas en fila */}
      <div className="cuerpo9">
        <SidebarIzq />
        <ArticleList />
        <SidebarDer />
      </div>

      <Footer9 />

    </div>
  )
}

export default App