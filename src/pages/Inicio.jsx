import { useContext } from 'react'
import Card from '../components/Card'
import ProductosContext from '../context/ProductosContext'
import './Inicio.scss'
import useTitulo from '../hooks/useTitulo'

const Inicio = () => { 
  const { productos } = useContext(ProductosContext)
  //console.log(productos)
  useTitulo('Inicio')
  
 
  return (
    <main>
    <section className="section-cards">
      <header className="section-cards__header">
        <div className="cover-copy">
          <p>Rita Cosméticos</p>
          <h1>Cosmética <em>natural</em></h1>
        </div>
        <img src="/img/serum.webp" alt="Sérum con gotero" />
      </header>

      <h2>Nuestros productos</h2>
      <div className="cards-container">
     {
      console.log(productos)
     }
  {
  productos && productos?.map((producto) => (
    <Card key={producto.id} producto={producto} />
  ))
}   
    
      </div>  
    </section>
   
  </main>
  )
}

export default Inicio