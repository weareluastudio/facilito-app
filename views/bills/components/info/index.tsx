// REACT
import React from 'react'

// COMPONENTES
import PageInfo from 'components/pageInfo'

// ICONOS
import ReceiptLongTwoTone from '@mui/icons-material/ReceiptLongTwoTone'

// STRINGS
import useStrings from 'hooks/lang'

const Info: React.FC = () => {
	// STRINGS
	const { $ } = useStrings()

	return (
		<PageInfo
			icon={<ReceiptLongTwoTone />}
			title={$`Facturación electrónica`}
			description={$`Certifica, anula, descarga y visualiza tus facturas.`}></PageInfo>
	)
}

export default Info
