import { createContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";


const CarritoContext = createContext()

const CarritoProvider = ( { children } ) => {
   
    const [ guardarCarrito, eliminarDelCarrito, limpiarCarrito, carrito ] = useLocalStorage('carrito', [])


    const agregarProductoAlCarritoContext = (producto) => {
        const existe = carrito.some(item => item.id === producto.id)
        guardarCarrito(existe
            ? carrito.map(item => item.id === producto.id
                ? { ...item, cantidad: item.cantidad + 1 }
                : item)
            : [...carrito, { ...producto, cantidad: 1 }])
    }

    const restarProductoDelCarritoContext = (id) => {
        const producto = carrito.find(item => item.id === id)
        if (!producto) return
        if (producto.cantidad === 1) return eliminarDelCarrito(id)
        guardarCarrito(carrito.map(item => item.id === id
            ? { ...item, cantidad: item.cantidad - 1 }
            : item))
    }

    const eliminarProductoDelCarritoContext = (id) => {
        console.log(id)
        eliminarDelCarrito(id)
    }

    const limpiarCarritoContext = () => {
        limpiarCarrito()
    }

    const guardarCarritoContext = () => {
        console.log(carrito)
    }

    const data = {
        carrito,
        totalUnidades: carrito.reduce((suma, producto) => suma + producto.cantidad, 0),
        agregarProductoAlCarritoContext,
        restarProductoDelCarritoContext,
        eliminarProductoDelCarritoContext,
        guardarCarritoContext,
        limpiarCarritoContext
    }

    return <CarritoContext.Provider value={data}>{ children }</CarritoContext.Provider>
}
export { CarritoProvider }
export default CarritoContext