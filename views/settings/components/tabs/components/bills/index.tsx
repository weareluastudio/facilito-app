// HOOKS
import useStrings from 'hooks/lang';
import React, { useContext, useState } from 'react';
// CONTEXTO
import SettingsContext from 'views/settings/context';

import { VisibilityOffTwoTone, VisibilityTwoTone } from '@mui/icons-material';
import FormatColorTextTwoToneIcon from '@mui/icons-material/FormatColorTextTwoTone';
import { IconButton, InputAdornment, TextField } from '@mui/material';

import TabInfo from '../tabInfo';
// ESTILOS
import Styles from './style.module.scss';
import onChangeInput from './tools';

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

	const [showPassword, setShowPassword] = useState<boolean>(false)

	const handlePassword = (show: boolean) => () => setShowPassword(show)

	return (
		<div style={{ display: show ? 'grid' : 'none' }} className={Styles.container}>
			<TabInfo
				title={$`Facturación electrónica`}
				body={$`Para poder emitir facturas electrónicas debes tener una cuenta de facturación activa.`}
			/>

			{businessRef.current?.billing && (
				<>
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
							name='username'
							id='username'
							variant='outlined'
							sx={{ width: '100%' }}
							onChange={handleInputs}
							label={$`Nombre de Usuario`}
							placeholder={$`Usuario de tu cuenta de facturación`}
							defaultValue={businessRef.current?.billing?.username ?? ''}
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
							name='password'
							id='password'
							variant='outlined'
							sx={{ width: '100%' }}
							onChange={handleInputs}
							label={$`Contraseña`}
							type={showPassword ? 'text' : 'password'}
							placeholder={$`Contraseña de tu cuenta de facturación`}
							defaultValue={businessRef.current?.billing?.password ?? ''}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<FormatColorTextTwoToneIcon color='primary' />
									</InputAdornment>
								),
								endAdornment: (
									<IconButton size='small' onClick={handlePassword(!showPassword)}>
										{showPassword ? <VisibilityOffTwoTone /> : <VisibilityTwoTone />}
									</IconButton>
								),
							}}
						/>
					</div>
				</>
			)}
		</div>
	)
}

export default Bills
