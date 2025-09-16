import React from 'react'

export const BasicTypes = () => {

const name: string = "Ruge";
const age: number = 20;
const isActive: boolean = true;

const names:string[]=["Julian", "Victor", "Jose", "Maria", "Ryan"]
      
  return (
    <div>BasicTypes
      <ol>
        <li>Nombre: {name}</li>
        <li>Edad: {age}</li>
        <li>Usuario Activo?: {isActive?<b>Si</b>: <b>No</b>}</li>
      </ol>
      <h2>Listar Nombres manualmente</h2>
      <ol>
        <li>nombre 1: {names[0]}</li>
        <li>nombre 2: {names[1]}</li>
        <li>nombre 3: {names[2]}</li>
        <li>nombre 4: {names[3]}</li>
        <li>nombre 5: {names[4]}</li>
      </ol>

      <ol>
        {names.map((name, index)=>
           <li key={index}>
             {name}
           </li>
        )}
      </ol>
    </div>
  
  )
}
