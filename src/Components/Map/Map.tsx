// REACT
// REACT
import React, { useEffect, useState } from 'react'

// UTILS
import { useLangCode } from 'Hooks/Context'
import { MAP_FRAME } from 'Utils/Maps'
import { getPosition } from 'Utils/Location'

interface MapProps {
	place?: string
	className?: string
}

const Map = ({ place, className }: MapProps) => {
	// ESTADO
	const [load, setLoad] = useState<string>('')

	// LENGUAJE
	const langCode = useLangCode()

	// CARGAR POSICIÓN INICIAL
	useEffect(() => {
		if (!place || place.length === 0)
			getPosition().then((position: Position | undefined) => {
				setLoad(
					`${MAP_FRAME}&q=${position?.coords.latitude}, ${
						position?.coords.longitude
					}&language=${langCode.toLowerCase()}`
				)
			})
		else setLoad(`${MAP_FRAME}&q=${place}&language=${langCode.toLowerCase()}`)
	}, [langCode, place])

	return (
		<iframe
			className={className}
			title='Map'
			src={load}
			width='100%'
			height='100%'
			frameBorder='0'
			allowFullScreen
		/>
	)
}

export default Map
