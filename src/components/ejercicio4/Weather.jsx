import { useState } from 'react'
import "../../styles/ejercicio4.css"

import Titulo from './Titulo'
import Tabs from './Tabs'
import ImagenClima from './ImagenClima'

// Importar las imágenes desde src/assets
import imgAfrica from '../../assets/Africa.jpg'
import imgAustralia from '../../assets/Australia.webp'
import imgSudamerica from '../../assets/South_America.jpg'

const continentes = [
  { id: 1, nombre: 'Africa',        color: '#c0392b', imagen: imgAfrica },
  { id: 2, nombre: 'Australia',     color: '#e67e22', imagen: imgAustralia },
  { id: 3, nombre: 'South America', color: '#2980b9', imagen: imgSudamerica },
]

function Weather() {
  const [tabActivo, setTabActivo] = useState(continentes[0])

  return (
    <div className="pagina4">
      <Titulo />
      <Tabs
        continentes={continentes}
        tabActivo={tabActivo}
        onCambiar={setTabActivo}
      />
      <ImagenClima tabActivo={tabActivo} />
    </div>
  )
}

export default Weather