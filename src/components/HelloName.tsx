    import React from 'react'
    import { Entity } from 'aframe-react'

    interface HelloNameProps {
    name: string
    }

    const HelloName: React.FC<HelloNameProps> = ({ name }) => {
    return (
        <Entity
        text={{


            value: `hola ${name}`,
            align: 'center',
            width: 6,
            color: 'Black',
        }}
        position={{ x: 0, y: 6, z: -3 }}
        />
    )
    }

    export default HelloName
