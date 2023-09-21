import React, { useContext } from 'react'

import TabInfo from '../tabInfo'

// ESTILOS
import Styles from './style.module.scss'

import FormatColorTextTwoToneIcon from '@mui/icons-material/FormatColorTextTwoTone'

// HOOKS
import useStrings from 'hooks/lang'

// CONTEXTO
import SettingsContext from 'views/settings/context'
import { InputAdornment, TextField } from '@mui/material'
import onChangeInput from './tools'

interface TabProps {
	show: boolean
}
const Bills: React.FC<TabProps> = ({ show }) => {
	// STRINGS
	const { $ } = useStrings()

	// CONTEXTO
	const { businessRef } = useContext(SettingsContext)

	// GUARDAR DATOS
	const handleInputs = (ev: React.ChangeEvent<HTMLInputElement>) => onChangeInput(ev, businessRef)

	return (
		<div style={{ display: show ? 'grid' : 'none' }} className={Styles.container}>
			<TabInfo
				title={$`Facturación electrónica`}
				body={$`Para poder emitir facturas electrónicas debes tener una cuenta de facturación activa.`}
			/>

			<div className={Styles.row}>
				<TextField
					id='nit'
					sx={{ width: '100%' }}
					name='nit'
					label={$`NIT`}
					variant='outlined'
					onChange={handleInputs}
					placeholder={$`Numero de identificación tributaria`}
					defaultValue={businessRef.current?.billing?.nit ?? ''}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<FormatColorTextTwoToneIcon color='primary' />
							</InputAdornment>
						),
					}}
				/>
			</div>

			<hr />

			<div className={Styles.row}>
				<TextField
					name='privateKey'
					id='privateKey'
					variant='outlined'
					sx={{ width: '100%' }}
					onChange={handleInputs}
					label={$`Clave privada`}
					placeholder={$`Clave privada de tu cuenta de facturación`}
					defaultValue={businessRef.current?.billing?.privateKey ?? ''}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<FormatColorTextTwoToneIcon color='primary' />
							</InputAdornment>
						),
					}}
				/>
			</div>

			<hr />

			<div className={Styles.row}>
				<TextField
					name='publicKey'
					id='publicKey'
					variant='outlined'
					sx={{ width: '100%' }}
					onChange={handleInputs}
					label={$`Clave publica`}
					placeholder={$`Clave publica de tu cuenta de facturación`}
					defaultValue={businessRef.current?.billing?.publicKey ?? ''}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<FormatColorTextTwoToneIcon color='primary' />
							</InputAdornment>
						),
					}}
				/>
			</div>
		</div>
	)
}

export default Bills
