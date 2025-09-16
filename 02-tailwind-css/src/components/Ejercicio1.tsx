import React, { useState } from 'react'

export const Ejercicio1 = () => {
  const [disable, setDisable] = useState(false);
  return (
    <div className=''>Ejercicio1
      <div className='grid grid-cols-2 gap-x-8'>
        <button className="border-2 border-dashed border-sky-500 p-2 rounded-lg
        hover:opacity-80 focus:ring-2"}>Boton</button>

      </div>
    </div>
  )
}