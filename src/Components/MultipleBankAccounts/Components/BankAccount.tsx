// REACT
import React from 'react'

// COMPONENTES
import SelectForm from 'Components/InputForm/SelectForm'
import InputForm from 'Components/InputForm/InputForm'

// GLOBALES
import { accountTypesMapped, accountTypes } from '../Helpers/Initials'

// HOOKS
import { useStrings } from 'Hooks/Context'

// PROPIEDADES
interface BankAccount {
	index: number
	styles: { [id: string]: string }
	accountValues: CompanyBankAccount | undefined
	onChangeBankAccount: (ev: React.ChangeEvent<HTMLInputElement>, index: number) => void
}

const BankAccount: React.FC<BankAccount> = (props: BankAccount) => {
	// STRINGS
	const lang = useStrings()

	// GUARDAR DATOS
	const handleInputs = (ev: React.ChangeEvent<HTMLInputElement>) =>
		props.onChangeBankAccount(ev, props.index)

	return (
		<section className={props.styles.cont_bancaria}>
			<h1>Información bancaria</h1>
			<div className={props.styles.info_bancaria}>
				<InputForm
					inputName='nameAccount'
					name={lang.components.products.shippingLabel}
					placeholder='nombre'
					onChange={handleInputs}
					width='45%'
					defaultValue={props.accountValues?.nameAccount || ''}
				/>
				<InputForm
					inputName='noAccount'
					name={lang.settings.no_account}
					placeholder='5027894121'
					onChange={handleInputs}
					width='45%'
					defaultValue={props.accountValues?.noAccount || ''}
				/>
				<SelectForm
					inputName='typeAccount'
					name={lang.settings.type_account}
					onChange={handleInputs}
					options={accountTypesMapped}
					width='45%'
					margin='0px 0px 10px 0px'
					defautlValue={props.accountValues?.typeAccount || accountTypes[0]}
				/>
				<InputForm
					inputName='bank'
					name={lang.settings.bank}
					onChange={handleInputs}
					width='45%'
					placeholder={lang.settings.bank}
					defaultValue={props.accountValues?.bank || ''}
				/>
			</div>
		</section>
	)
}

export default BankAccount
