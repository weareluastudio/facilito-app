import React, { useState, useEffect } from 'react'

// ESTILOS
import Styles from './Color.module.scss'

// ICONOS
import Slider from '@material-ui/core/Slider'

// INTERFAZ
interface ColorProps {
	onBackground: any
	colorInitial: string
	onChange?: any
}

const Color = (props: ColorProps) => {
	// ESTADO DE COLOR
	const [background, setBackground] = useState<string[]>([])
	const [color, setColor] = useState<string>(props.colorInitial)

	useEffect(() => {
		if (props.colorInitial === 'none') {
			setBackground(['#346898', '#511f73', '078'])
		} else {
			const res = props.colorInitial.split('#')
			const deg = res[0].split('(')
			setBackground((prevBackground: string[]) => {
				const tmpBack = [...prevBackground]
				tmpBack[0] = `#${res[1].substr(0, 6)}`
				tmpBack[1] = `#${res[2].substr(0, 6)}`
				tmpBack[2] = deg[1].substr(0, 3)
				return tmpBack
			})
		}
	}, [props.colorInitial])

	// CAMBIAR COLORES
	const computeColor = (id: number, value: any) => {
		const back: string[] = background

		switch (id) {
			case 1:
				console.log('cambio de color 0:', value.target.value)
				back[0] = value.target.value
				setBackground(back)
				setColor(
					`transparent linear-gradient(${background[2]}deg, ${background[0]} 0%, ${background[1]} 100%) 0% 0% no-repeat padding-box`
				)
				break
			case 2:
				console.log('cambio de color 1:', value.target.value)
				back[1] = value.target.value
				setBackground(back)
				setColor(
					`transparent linear-gradient(${background[2]}deg, ${background[0]} 0%, ${background[1]} 100%) 0% 0% no-repeat padding-box`
				)
				break
		}

		console.log('color initial', props.colorInitial)
		// ASIGNAR
		props.onBackground(
			`transparent linear-gradient(${background[2]}deg, ${background[0]} 0%, ${background[1]} 100%) 0% 0% no-repeat padding-box`
		)
	}

	// CAMBIAR INCLINACIÓN
	const changeColorDegrees = (_event: any, newValue: number | number[]) => {
		console.log('cambio de degrades:', newValue, _event)
		const back = background
		back[2] = String(newValue).padStart(3, '0')
		setBackground(back)
		setColor(
			`transparent linear-gradient(${background[2]}deg, ${background[0]} 0%, ${background[1]} 100%) 0% 0% no-repeat padding-box`
		)
		// ASIGNAR
		props.onBackground(
			`transparent linear-gradient(${background[2]}deg, ${background[0]} 0%, ${background[1]} 100%) 0% 0% no-repeat padding-box`
		)
	}

	console.log(background)

	return (
		<div className={Styles.container}>
			{background.length === 3 ? (
				<div className={Styles.top}>
					<div className={Styles.cont_input}>
						<input
							type='color'
							onChange={(e: any) => computeColor(1, e)}
							defaultValue={background[0]}
						/>
						<input
							type='color'
							onChange={(e: any) => computeColor(2, e)}
							defaultValue={background[1]}
						/>
					</div>
					<Slider
						defaultValue={parseInt(background[2]) || 42}
						onChange={changeColorDegrees}
						marks
						min={0}
						max={360}
						aria-labelledby='degrees-slider'
						valueLabelDisplay='auto'
					/>
				</div>
			) : (
				''
			)}
			<div
				className={Styles.cont_view}
				style={{
					background:
						color === 'none'
							? 'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box'
							: color,
				}}
			/>
		</div>
	)
}

export default Color
