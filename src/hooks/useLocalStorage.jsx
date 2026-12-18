import { useState } from "react"

export const useLocalStorage = ( clave, valorInicial = []) => {

    const getValorAlmacenado = () => {

        try {
            const valorAlmacenado = window.localStorage.getItem(clave)
            return valorAlmacenado ? JSON.parse(valorAlmacenado) : valorInicial
        } catch (error) {
            console.error(`Error al obtener ${clave} del localStorage ${error}`)
            return valorInicial
        }

    }

    const [valorAlmacenado, setValorAlmacenado] = useState(getValorAlmacenado())

    const guardarValores = (valores) => {
        setValorAlmacenado(valores)
        try {
            window.localStorage.setItem(clave, JSON.stringify(valores))
        } catch (error) {
            console.error(`Error al guardar ${clave} del localStorage: ${error}`)
        }
    }

    const eliminarValor = (id) => {
        guardarValores(valorAlmacenado.filter(item => item.id !== id))
    }

    const limpiarValores = () => {
        guardarValores(valorInicial)
    }

    return [ guardarValores, eliminarValor, limpiarValores, valorAlmacenado ]

}

