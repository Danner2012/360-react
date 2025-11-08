    import React, { useState } from 'react'
    import { Entity } from 'aframe-react'

    interface InfoImageProps {
    src: string
    info: string
    position?: { x: number; y: number; z: number }
    }

    const InfoImage: React.FC<InfoImageProps> = ({
    src,
    info,
    position = { x: 0, y: 1.5, z: -3 },
    }) => {
    const [showInfo, setShowInfo] = useState(false)

    const handleClick = () => {
        setShowInfo(!showInfo)
    }

    return (
        <>
        <Entity
            geometry={{ primitive: 'plane', height: 2, width: 2 }}
            material={{ src }}
            position={position}
            events={{ click: handleClick }}
        />

        {showInfo && (
            <Entity
            text={{
                value: info,
                align: 'left',
                width: 4,
                color: 'Black',
            }}
            position={{
                x: position.x + 3.5, 
                y: position.y,        
                z: position.z,
            }}
            />
        )}
        </>
    )
    }

    export default InfoImage
