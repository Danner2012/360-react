import React from 'react'
import { Entity, Scene } from 'aframe-react'
import InfoImage from './components/InfoImage'

const App: React.FC = () => {
  return (
    <Scene>
      <Entity primitive="a-sky" src="/360.jpg" rotation="0 -90 0" />

      <Entity primitive="a-camera" position="0 1.6 0">
        <Entity primitive="a-cursor" />
      </Entity>

      <InfoImage
        src="/super.jpeg"
        info="Simbolo de Superman, el es un superheroe con fuerza sobrehumana, la capacidad de volar y casi invulnerabilidad, este simbolo es considerado ESPERANZA."
        position={{ x: 0, y: 1.5, z: -3 }}
      />
    </Scene>
  )
}

export default App
