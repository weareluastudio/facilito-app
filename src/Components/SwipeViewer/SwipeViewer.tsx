// REACT
import React, { useState } from 'react'

// SWIPE
import SwipeableViews from 'react-swipeable-views'
import IconButton from '@material-ui/core/IconButton'

// ESTILOS
import Styles from './SwipeViewer.module.scss'

// ICONOS
import ChevronRight from '@material-ui/icons/ChevronRight'
import ChevronLeft from '@material-ui/icons/ChevronLeft'

// PROPIEDADES
interface SwipeViewerProps {
	images: string[]
	alts?: string[]
}

const SwipeViewer = (props: SwipeViewerProps) => {
	// CONTADOR
	const [index, setIndex] = useState<number>(0)

	// MANEJAR INDEX
	const handleIndex = (add: number) => () => {
		const limitedIndex = Math.min(Math.max(0, index + add), props.images.length - 1)

		// ACTUALIZAR
		setIndex(limitedIndex)
	}

	// CAMBIAR INDEX
	const changeIndex = (index: number) => setIndex(index)

	return (
		<div className={Styles.container}>
			<SwipeableViews
				enableMouseEvents
				className={Styles.slider}
				index={index}
				onChangeIndex={changeIndex}>
				{props.images.map((pic: string, key: number) => (
					<div key={`picture_${key}`}>
						<img src={pic} alt={props.alts ? props.alts[key] : ''} />
					</div>
				))}
			</SwipeableViews>
			{props.images.length > 1 && (
				<div className={Styles.swipeControls}>
					<IconButton onClick={handleIndex(-1)}>
						<ChevronLeft />
					</IconButton>
					<IconButton onClick={handleIndex(1)}>
						<ChevronRight />
					</IconButton>
				</div>
			)}
		</div>
	)
}

export default SwipeViewer
