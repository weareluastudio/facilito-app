// REACT
import React from 'react'

// HOOKS
import useStrings from 'hooks/lang'

// MATERIAL
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'

// PROPIEDADES
interface InvoiceTypeProps {
	setSummaryData: SetState<FormSummaryData>
	setFieldValue: (name: string, value: string | null) => unknown
	permissions?: CompanyPermissions
	className?: string
	value: unknown
}

const InvoiceTypeProps: React.FC<InvoiceTypeProps> = (props: InvoiceTypeProps) => {
	// STRINGS
	const { $ } = useStrings()

	return (
		<FormControl component='fieldset' className={props.className}>
			{/* LABEL */}
			<InputLabel id='invoice-type-label-inp'>{$`Tipo de factura:`}</InputLabel>

			{/* SELECTS */}
			<Select
				id='invoice-type'
				defaultValue={''}
				label={$`Método de pago:`}
				labelId='invoice-type-label'
				value={props.value as string}>
				<MenuItem value={$`Factura`}>{$`Factura`}</MenuItem>
				<MenuItem
					value={$`Comprobante de Crédito Fiscal`}>{$`Comprobante de Crédito Fiscal`}</MenuItem>
				<MenuItem value={$`Nota de Remisión`}>{$`Nota de Remisión`}</MenuItem>
				<MenuItem value={$`Nota de Crédito`}>{$`Nota de Crédito`}</MenuItem>
				<MenuItem value={$`Nota de Débito`}>{$`Nota de Débito`}</MenuItem>
				<MenuItem value={$`Comprobante de Retención`}>{$`Comprobante de Retención`}</MenuItem>
				<MenuItem value={$`Comprobante de Liquidación`}>{$`Comprobante de Liquidación`}</MenuItem>
				<MenuItem
					value={$`Documento Contable de Liquidación`}>{$`Documento Contable de Liquidación`}</MenuItem>
				<MenuItem value={$`Factura de Exportación`}>{$`Factura de Exportación`}</MenuItem>
				<MenuItem value={$`Factura Sujeto Excluido`}>{$`Factura Sujeto Excluido`}</MenuItem>
				<MenuItem value={$`Comprobante de Donación`}>{$`Comprobante de Donación`}</MenuItem>
			</Select>
		</FormControl>
	)
}

export default InvoiceTypeProps
