import { useContext } from 'react'
import CarritoContext from '../context/CarritoContext'
import './Cantidad.scss'

export default function Cantidad({ producto, detalle = false }) {
  const { carrito, agregarProductoAlCarritoContext, restarProductoDelCarritoContext } = useContext(CarritoContext)
  const cantidad = carrito.find(item => item.id === producto.id)?.cantidad ?? 0

  function sumar(event) {
    event.stopPropagation()
    agregarProductoAlCarritoContext(producto)
  }

  if (!cantidad) {
    return (
      <button type="button" className={detalle ? 'productDetail-info__button' : 'button-card-carrito'}
        onClick={sumar}>
        Agregar
      </button>
    )
  }

  return (
    <div className="cantidad" role="group" aria-label={producto.name} onClick={event => event.stopPropagation()}>
      <button type="button" aria-label={`Restar una unidad de ${producto.name}`}
        onClick={() => restarProductoDelCarritoContext(producto.id)}>−</button>
      <output aria-label="Cantidad">{cantidad}</output>
      <button type="button" aria-label={`Sumar una unidad de ${producto.name}`} onClick={sumar}>+</button>
    </div>
  )
}

Cantidad.propTypes = {
  producto({ producto }) {
    if (producto?.id == null || typeof producto.name !== 'string') {
      return new Error('Cantidad requiere un producto con id y nombre')
    }
  },
  detalle({ detalle }) {
    if (detalle !== undefined && typeof detalle !== 'boolean') {
      return new Error('detalle debe ser booleano')
    }
  }
}
