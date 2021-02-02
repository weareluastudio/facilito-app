// REACT
import React, { ChangeEvent } from 'react'

// ESTILOS
import Styles from './FormHeader.module.scss'

// ICONS
import Business from '@material-ui/icons/Business'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// PROPS
interface FormHeaderProps {
	onChangeDescription?: (text: string) => unknown
	formDescription?: string
	previewMode?: boolean
	formTitle?: string
	clientMode?: boolean
	banner: string
	company?: {
		picture: string | null
		name: string
	}
}

const FormHeader: React.FC<FormHeaderProps> = (props: FormHeaderProps) => {
	// EMPRESA
	const company = useCompany()

	// STRINGS
	const lang = useStrings()

	// ENVIAR DESCRIPCIÓN
	const sendDescription = (ev: ChangeEvent) => {
		// INPUT
		const inp = ev.target as HTMLInputElement
		const val: string = inp.value.trim()

		// ENVIAR
		props.onChangeDescription && props.onChangeDescription(val)
	}

	return (
		<div className={Styles.container}>
			{props.banner.length > 0 ? (
				<img src={props.banner} alt='Banner' className={Styles.banner} />
			) : (
				<div className={Styles.defBanner}>
					{!props.clientMode && (
						<>
							<p>{lang.newForm.banner.title}</p>
							<span>{lang.newForm.banner.text}</span>
						</>
					)}
				</div>
			)}

			<div className={Styles.content}>
				{props.company?.picture || company?.picture ? (
					<img src={props.company?.picture || company?.picture} alt='Company Pic' />
				) : (
					<Business />
				)}
				<h1>{props.company?.name || company?.name}</h1>
				<h2>{props.formTitle || lang.newForm.title}</h2>
				{props.clientMode ? (
					<p>{props.formDescription}</p>
				) : (
					<textarea
						readOnly={props.previewMode}
						defaultValue={props.formDescription}
						rows={3}
						id='description'
						placeholder={lang.newForm.description}
						onChange={sendDescription}
						className={props.previewMode ? Styles.previewDescription : undefined}
					/>
				)}
			</div>
		</div>
	)
}

export default FormHeader
