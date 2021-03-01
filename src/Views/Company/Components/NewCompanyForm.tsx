// REACT
import React, { FormEvent } from 'react'

// ESTILOS
import Styles from '../Company.module.scss'

// COMPONENTES
import PhoneField from 'Components/PhoneInput/PhoneInput'
import Select from 'Components/Inputs/Select'
import Input from 'Components/Inputs/Text'

// SHARED
import { inputIcons } from './Shared'

// HOOKS
import { useStrings } from 'Hooks/Context'

// PROPIEDADES
interface NewCompanyFormProps {
	phone: string
	isNewCompany: boolean
	preventReload: (ev: FormEvent) => unknown
	changeForm: (newCompany: boolean) => (ev: React.MouseEvent) => unknown
	saveOnBusinessDataEv: (data: InputData) => unknown
	savePhoneOnBusinessDataEv: (phone: string) => unknown
}

const NewCompanyForm = (props: NewCompanyFormProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<div
			className={Styles.newBrand}
			style={{
				opacity: props.isNewCompany ? '1' : '0.4',
			}}
			onClick={props.changeForm(true)}>
			<h1>{lang.business.newBrand.title}</h1>
			<p>{lang.business.newBrand.info}</p>

			<form onSubmit={props.preventReload}>
				{lang.business.newBrand.inputs.map((input: FormInput, key: number) => (
					<Input
						required
						key={key}
						icon={inputIcons[key]}
						onWrite={props.saveOnBusinessDataEv}
						type={input.type}
						id={input.field}
						placeholder={input.label}
					/>
				))}
				<PhoneField
					onChange={props.savePhoneOnBusinessDataEv}
					value={props.phone}
					name='phone'
					id='phone'
					placeholder={lang.business.newBrand.phoneInput}
					className={Styles.phoneField}
				/>
				<Select
					icon={inputIcons[3]}
					required
					onWrite={props.saveOnBusinessDataEv}
					defaultValue={
						lang.business.newBrand.category.data
							? lang.business.newBrand.category.data[0]
							: undefined
					}
					data={lang.business.newBrand.category.data || ['']}
					id={lang.business.newBrand.category.field}
					disableFirst
				/>
			</form>
		</div>
	)
}

export default NewCompanyForm
