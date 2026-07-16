import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import data from './data/videojuegos';
import TablaVideojuegos from './components/TablaVideojuegos';

function App() {
  const [videojuegos] = useState(data);

  return (
    <div className = "app">
      <h1> Tienda de Videojuegos</h1>
      <TablaVideojuegos
        videojuegos={videojuegos}/>
    </div>
  );

}

export default App
