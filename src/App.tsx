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
        info="Superman es un superheroe con fuerza sobrehumana, la capacidad de volar y casi invulnerabilidad, cuya identidad secreta es Clark Kent. Originario del planeta Krypton, es conocido por sus poderes como la vision de calor, la vision de rayos X y el superaliento. Adopta el nombre de Clark Kent al ser criado en la Tierra, donde usa sus habilidades para proteger a la humanidad. "
        position={{ x: 0, y: 1.5, z: -3 }}
      />
    </Scene>
  )
}

export default App
