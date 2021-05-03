// REACT
import React from 'react'

// GLOBALES
import { defBankAccount } from './Helpers/Initials'

// COMPONENTES
import BankAccount from './Components/BankAccount'

// MATERIAL
import Button from '@material-ui/core/Button'

// PROPIEDADES
interface MultipleBankAccountProps {
	styles: { [id: string]: string }
	bankAccounts?: CompanyBankAccount[]
	setBusinessBankAccounts: React.Dispatch<React.SetStateAction<Business>>
}

const MultipleBankAccounts: React.FC<MultipleBankAccountProps> = (
	props: MultipleBankAccountProps
) => {
	// AGREGAR A LA LISTA
	const onChangeBankAccount = (ev: React.ChangeEvent<HTMLInputElement>, index: number) => {
		const { value, name } = ev.target
		props.setBusinessBankAccounts((prevBusiness: Business) => {
			const tmpList = { ...prevBusiness }
			const bankAccounts = tmpList.bankAccounts || []
			bankAccounts[index][name] = value
			tmpList.bankAccounts = bankAccounts
			return tmpList
		})
	}

	// AGREGAR/REMOVER CUENTA
	const addOrRemoveAccount = (remove?: boolean) => () =>
		props.setBusinessBankAccounts((prevBusiness: Business) => {
			// COPIAR
			const tmpList = { ...prevBusiness }
			const bankAccounts = tmpList.bankAccounts || []

			// AGREGAR O REMOVER
			if (!remove) bankAccounts.push({...defBankAccount})
			else if (bankAccounts.length > 1) bankAccounts.pop()
			tmpList.bankAccounts = bankAccounts

			// ACTUALIZAR
			return tmpList
		})

	return (
		<div style={{ width: '100%' }}>
			<section className={`${props.styles.cont_bancaria} ${props.styles.cont_bancaria_header}`}>
				<h1>Información bancaria</h1>
				<div className={props.styles.cont_bancaria_btns}>
					<Button variant='contained' color='primary' onClick={addOrRemoveAccount()}>
						Agregar cuenta
					</Button>
					<Button variant='contained' color='primary' onClick={addOrRemoveAccount(true)}>
						Remover cuenta
					</Button>
				</div>
			</section>
			{props.bankAccounts &&
				props.bankAccounts.map((bankAccount: CompanyBankAccount, index: number) => (
					<BankAccount
						index={index}
						styles={props.styles}
						key={`bankAccount_${index}`}
						accountValues={bankAccount}
						onChangeBankAccount={onChangeBankAccount}
					/>
				))}
		</div>
	)
}

export default MultipleBankAccounts
