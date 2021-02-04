// REACT
import React, { ChangeEvent } from 'react'

// ESTILOS
import Styles from './FormFrame.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormControl from '@material-ui/core/FormControl'
import RadioGroup from '@material-ui/core/RadioGroup'
import FormLabel from '@material-ui/core/FormLabel'
import Radio from '@material-ui/core/Radio'

// PROPIEDADES
interface FormFrameProps {
	onSize: (w: string, h: string) => unknown
	url: string
}

const FormFrame = (props: FormFrameProps) => {
	// STRINGS
	const lang = useStrings()

	// ACTUALIZAR
	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		// INPUT
		const inp = event.target as HTMLInputElement
		const val = inp.value

		// ENVIAR
		if (val === 'lit') props.onSize('300', '400')
		else if (val === 'med') props.onSize('500', '700')
		else if (val === 'big') props.onSize('700', '900')
	}

	return (
		<div className={Styles.container}>
			<FormControl component='fieldset'>
				<FormLabel component='legend'>{lang.newForm.iFrame.sizesLbl}</FormLabel>
				<RadioGroup
					className={Styles.sizes}
					aria-label='size'
					name='formSize'
					defaultValue='lit'
					onChange={handleChange}>
					<FormControlLabel
						value='lit'
						control={<Radio color='primary' />}
						label={lang.newForm.iFrame.sizes[0]}
					/>
					<FormControlLabel
						value='med'
						control={<Radio color='primary' />}
						label={lang.newForm.iFrame.sizes[1]}
					/>
					<FormControlLabel
						value='big'
						control={<Radio color='primary' />}
						label={lang.newForm.iFrame.sizes[2]}
					/>
				</RadioGroup>
			</FormControl>
			<div className={Styles.frameContainer}>
				<iframe src={props.url} title='FormPreview' />
			</div>
		</div>
	)
}

export default FormFrame
