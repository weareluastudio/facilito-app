// REACT
import React from 'react'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'

// ICONS
import PaymentIcon from '@material-ui/icons/Payment'
import StarsIcon from '@material-ui/icons/Stars'
import Delete from '@material-ui/icons/Delete'

// PROPIEDADES
interface PaymentAccountProps {
	index: number
	styles: { [id: string]: string }
	accountValues: CompanyPaymentAccount
	removeAccount: (index: number) => () => unknown
	setMainAccount: (index: number) => () => unknown
}

const PaymentAccount: React.FC<PaymentAccountProps> = (props: PaymentAccountProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<section className={props.styles.cont_pagos}>
			<div className={props.styles.info_pagos}>
				<PaymentIcon />

				<div>
					<p>{props.accountValues.name}</p>
					<p>•••••{props.accountValues.account.substr(-4)}</p>
				</div>

				{props.accountValues.main && <span>{lang.business.mainAccount}</span>}
			</div>
			<div className={props.styles.btns_pagos}>
				<IconButton color='primary' type='button' onClick={props.removeAccount(props.index)}>
					<Delete />
				</IconButton>
				<IconButton color='primary' type='button' onClick={props.setMainAccount(props.index)}>
					<StarsIcon />
				</IconButton>
			</div>
		</section>
	)
}

export default PaymentAccount
