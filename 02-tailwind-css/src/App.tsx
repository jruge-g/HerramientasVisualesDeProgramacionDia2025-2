import { useState } from 'react'
import './App.css'
import { Counter } from './components/counter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='flex flex-col justify-center items-center h-svh w-svw'>
        <h1 className='text-4xl mb-5'>Contador</h1>
        <Counter/>
      </div>
    </>
  )
}

export default App
