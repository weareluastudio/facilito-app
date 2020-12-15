// REACT
import React, { useState } from 'react'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// LENGUAJE
import { useCompany, useStrings } from 'Hooks/Context'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// ESTILOS
import Styles from './Index.module.scss'

// MATERIAL UI
import Business from '@material-ui/icons/Business'

// HOOKS
import Visibility from '@material-ui/icons/Visibility'

// COMPONENTE
const Index = () => {
	// ESTADO
	const [products, setProducts] = useState<any>([])

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()

	// ENVIAR A VISITOR
	const sendCreate = () => {
		history.push(ROUTES.products.replace(':companyURL', company?.url || ''))
    }
    
    setProducts([1,2,3])

	return (
		<div className={Styles.container}>
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					{!company?.picture ? <Business /> : <img src={company?.picture} alt={company?.name} />}
					<div className={Styles.header_info_text}>
						<h1>{company?.name}</h1>
						<p>{company?.category}</p>
					</div>
					<ButtonFA
						name={lang.form_edit.view_visitor}
						icon={<Visibility />}
						onClick={sendCreate}
						color='#FFFFFF'
						background='#F0F0F01a'/>
				</div>
				<div/>
			</section>
			<div className={Styles.div_center}>
				<div className={Styles.center_info}>
					<h1>{lang.forms.forms}</h1>
					<p>{`${products.length} ${lang.products.product_1} ${company?.name}`}</p>
				</div>
			</div>
			<section className={Styles.products}>
				
			</section>
		</div>
	)
}

export default Index
