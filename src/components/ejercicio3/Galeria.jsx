import { useState } from 'react'
// useState es un hook — una función especial de React
import "../../styles/ejercicio3.css"
import Miniaturas from './Miniaturas'
import ImagenPrincipal from './ImagenPrincipal'

const imagenes = [
        { id: 1, titulo: 'Habitación 1', color: '#c0392b' },
        { id: 2, titulo: 'Habitación 2', color: '#2980b9' },
        { id: 3, titulo: 'Habitación 3', color: '#27ae60' },
]

function Galeria() {

    const [imagenActiva, setImagenActiva] = useState(imagenes[0])
    return (
    <div className="galeria">

        <Miniaturas
        imagenes={imagenes}
        // Pasamos el array completo como prop

        imagenActiva={imagenActiva}

        onSeleccionar={setImagenActiva}
        />
        <ImagenPrincipal imagen={imagenActiva} />
      {/* Solo recibe la imagen activa — muestra lo que el estado diga */}
    </div>
    )
}

export default Galeria