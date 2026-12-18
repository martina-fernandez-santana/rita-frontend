import { useContext } from 'react'
import ItemCarrito from './ItemCarrito.jsx'
import CarritoContext from '../context/CarritoContext'
import { formatoARS } from '../cart/moneda'
import './ListadoCarrito.scss'

const ListadoCarrito = () => {
  const { carrito, totalUnidades, limpiarCarritoContext, guardarCarritoContext } = useContext(CarritoContext)

  if (!carrito.length) {
    return <p className="carrito-vacio">No hay productos en tu carrito.</p>
  }

  const items = carrito.map(producto => ({
    producto,
    subtotal: producto.precio * producto.cantidad,
  }))
  const total = formatoARS.format(items.reduce((suma, item) => suma + item.subtotal, 0))

  return (
    <div className="listado-carrito">
      <ul aria-label="Productos del carrito">
        {items.map(({ producto, subtotal }) => (
          <ItemCarrito key={producto.id} producto={producto} subtotal={subtotal} />
        ))}
      </ul>
      <section className="resumen-carrito">
        <h2>Resumen de compra</h2>
        <dl aria-live="polite" aria-atomic="true">
          <div><dt>Unidades</dt><dd>{totalUnidades}</dd></div>
          <div><dt>Subtotal</dt><dd>{total}</dd></div>
          <div><dt>Total</dt><dd>{total}</dd></div>
        </dl>
        <button onClick={guardarCarritoContext}>Comprar</button>
        <button onClick={limpiarCarritoContext}>Vaciar carrito</button>
      </section>
    </div>
  )
}

export default ListadoCarrito
