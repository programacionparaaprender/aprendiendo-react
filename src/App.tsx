import { useState } from 'react'
import './App.css'
import Props from './components/Props'
import Contador from './components/Contador';
import Controles from './components/Controles';
import InputTexto from './components/InputTexto';
import Formulario from './components/Formulario';
import MensajeCondicional from './components/MensajeCondicional';
import Sesion from './components/Sesion';
import MensajeConsola from './components/MensajeConsola';
import ConsumoApi from './components/ConsumoApi';

function App() {
  const [nombre, setNombre] = useState('Luis');
  const [count, setCount] = useState(0)
  return (
    <>
      <Props nombre={nombre} />
      <hr />
      <Contador count={count} />
      <hr />
      <Controles setCount={setCount} />
      <hr />
      <InputTexto />
      <hr />
      <Formulario />
      <hr />
      <MensajeCondicional />
      <hr />
      <Sesion />
      <hr />
      <MensajeConsola />
      <hr />
      <ConsumoApi />
    </>
  )
}

export default App
