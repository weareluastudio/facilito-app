import React, { useState } from 'react'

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
	const [backgorund, setBackground] = useState<string[]>(['#346898', '#511F73', '042'])
	const [color, setColor] = useState<string>(props.colorInitial)

	// CAMBIAR COLORES
	const computeColor = (id: number, value: any) => {
		const back: string[] = backgorund
		switch (id) {
			case 1:
				back[0] = value.target.value
				setBackground(back)
				setColor(
					`transparent linear-gradient(${backgorund[2]}deg, ${backgorund[0]} 0%, ${backgorund[1]} 100%) 0% 0% no-repeat padding-box`
				)
				break
			case 2:
				back[1] = value.target.value
				setBackground(back)
				setColor(
					`transparent linear-gradient(${backgorund[2]}deg, ${backgorund[0]} 0%, ${backgorund[1]} 100%) 0% 0% no-repeat padding-box`
				)
				break
		}
		// ASIGNAR
		props.onBackground(
			`transparent linear-gradient(${backgorund[2]}deg, ${backgorund[0]} 0%, ${backgorund[1]} 100%) 0% 0% no-repeat padding-box`
		)
	}

	// CAMBIAR INCLINACIÓN
	const changeColorDegrees = (_event: any, newValue: number | number[]) => {
		const back = backgorund
		back[2] = String(newValue).padStart(3, '0')
		setBackground(back)
		setColor(
			`transparent linear-gradient(${backgorund[2]}deg, ${backgorund[0]} 0%, ${backgorund[1]} 100%) 0% 0% no-repeat padding-box`
		)
		// ASIGNAR
		props.onBackground(
			`transparent linear-gradient(${backgorund[2]}deg, ${backgorund[0]} 0%, ${backgorund[1]} 100%) 0% 0% no-repeat padding-box`
		)
	}

	return (
		<div className={Styles.container}>
			<div className={Styles.top}>
				<div className={Styles.cont_input}>
					<input
						type='color'
						onChange={(e: any) => computeColor(1, e)}
						defaultValue={backgorund[0]}
					/>
					<input
						type='color'
						onChange={(e: any) => computeColor(2, e)}
						defaultValue={backgorund[1]}
					/>
				</div>
				<Slider
					defaultValue={42}
					onChange={changeColorDegrees}
					marks
					min={0}
					max={360}
					aria-labelledby='degrees-slider'
					valueLabelDisplay='auto'
				/>
			</div>
			<div className={Styles.cont_view} style={{ background: color }} />
		</div>
	)
}

export default Color
