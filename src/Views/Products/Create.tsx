// REACT
import React from 'react' // useState

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// LENGUAJE
import { useCompany, useStrings } from 'Hooks/Context'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// ESTILOS
import Styles from './Create.module.scss'

// MATERIAL UI
import Business from '@material-ui/icons/Business'

// HOOKS
import { Add, KeyboardBackspace, Save } from '@material-ui/icons'
import InputForm from 'Components/InputForm/InputForm'
import TextareaForm from 'Components/InputForm/TextareaForm'
import SelectForm from 'Components/InputForm/SelectForm'
import { Image } from '@material-ui/icons'

// COMPONENTE
const Create = () => {
	// ESTADO
	// const [products, setProducts] = useState<any>([])

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()

	// ENVIAR A VISITOR
	const sendCreate = () => {
		history.push(ROUTES.products.replace(':companyURL', company?.url || ''))
	}

	// FILTRO DE FORMULARIOS
	const dataFilter = lang.business.newBrand.category.data!.map((category: string) => {
		return { name: category, value: category }
	})

	return (
		<div className={Styles.container}>
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					{!company?.picture ? <Business /> : <img src={company?.picture} alt={company?.name} />}
					<div className={Styles.header_info_text}>
						<h1>{lang.create_product.create}</h1>
					</div>
					<ButtonFA
						name={lang.create_product.back}
						icon={<KeyboardBackspace />}
						onClick={sendCreate}
						color='#FFFFFF'
						background='#F0F0F01a'
					/>
				</div>
				<div />
				<ButtonFA
					name={lang.create_product.save_product}
					icon={<Save />}
					onClick={sendCreate}
					color='#FFFFFF'
					background='#F0F0F01a'
				/>
			</section>
			<div className={Styles.div_center}>
				<div className={Styles.info_product}>
					<InputForm
						name={lang.create_product.title}
						placeholder='Añade el titulo de tu producto'
						onChange={''}
					/>
					<TextareaForm
						width='100%'
						name={lang.create_product.description}
						placeholder='Añade una descripcion a tu producto'
						onChange={''}
					/>
					<div className={Styles.cont_input_info}>
						<SelectForm
							name={lang.create_product.categori}
							onChange={''}
							options={dataFilter}
							width='70%'
						/>

						<ButtonFA
							name={lang.create_product.add}
							background='#1AA5BB'
							color='#fff'
							icon={<Add/>}
						/>
					</div>
					<hr />
					<div className={Styles.cont_input_info}>
						
						<InputForm
							name={lang.create_product.new_categori}
							placeholder='Añade el titulo de tu producto'
							onChange={''}
							width='70%'
						/>
						<ButtonFA
							name={lang.create_product.save}
							background='#511F73'
							color='#fff'
							icon={<Save/>}
						/>
					</div>
				</div>
				<div className={Styles.picture_product}>
					<div className={Styles.title}>
						<Image />
						{lang.create_product.picture_product}
					</div>
					<img
						src='https://miro.medium.com/max/10368/1*o8tTGo3vsocTKnCUyz0wHA.jpeg'
						alt='photo_product'
					/>
					<p>{lang.create_product.recomendate_picture}</p>
					<p>{lang.create_product.size_max}</p>
					<ButtonFA name={lang.create_product.replace_picture} background='#1AA5BB' color='#fff' />
				</div>
			</div>
		</div>
	)
}

export default Create
