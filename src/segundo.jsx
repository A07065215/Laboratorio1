import React from 'react'

const Segundo = () => {
    const saludo = "Hola Mundo Tec";

    function mostrarSaludo() {
        return('Saludando desde la funcion')
    }

    return (
        <div>
            {saludo}
            {mostrarSaludo()}
        </div>
    )
}

export default Segundo  