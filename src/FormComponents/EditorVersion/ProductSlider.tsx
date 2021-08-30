// REACT
import React, { useState, MouseEvent, ChangeEvent, useContext } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Autocomplete from '@material-ui/lab/Autocomplete'
import FormControl from '@material-ui/core/FormControl'
import IconButton from '@material-ui/core/IconButton'
import InputLabel from '@material-ui/core/InputLabel'
import TextField from '@material-ui/core/TextField'
import MenuItem from '@material-ui/core/MenuItem'
import Select from '@material-ui/core/Select'
import Input from '@material-ui/core/Input'
import Menu from '@material-ui/core/Menu'

// DND
import {
	DragDropContext,
	DropResult,
	Droppable,
	Draggable,
	DroppableProvided,
} from 'react-beautiful-dnd'
// @ts-ignore
import NaturalDragAnimation from 'natural-drag-animation-rbdnd'

// STRINGS
import { useCompany, useStrings } from 'Hooks/Context'

// ICONOS
import Search from '@material-ui/icons/Search'
import Close from '@material-ui/icons/Close'
import Add from '@material-ui/icons/Add'

// UTILS
import { useCompanyProducts } from 'Hooks/Products'

// CONTEXTO
import FormContext from 'Views/NewForm/Helpers/Context'

const ProductSlider: React.FC = () => {
	// STRINGS
	const lang = useStrings()
	const company = useCompany()

	// CONTEXTO
	const props = useContext(FormContext)

	// PRODUCTOS
	const [companyProducts, setCompanyProducts] = useState<Product[] | null>([])
	const [productsList, setProductList] = useState<string[]>(
		props.products ? [...props.products] : ['']
	)

	// CATEGORÍAS
	const [selectedCategory, setSelectedCategory] = useState<string>('')

	// MENU DE BÚSQUEDA
	const [openSearchProducts, setOpenSearchProducts] = useState<HTMLInputElement | null>(null)

	// REORDENAR DRAG N DROP
	const handleDragNDrop = (res: DropResult) => {
		setProductList((prevProductList: string[]) => {
			const tmpList = [...prevProductList]
			const [reorderedItem] = tmpList.splice(res.source.index, 1)

			// AGREGAR A ESTADO Y REFERENCIA
			tmpList.splice(res.destination?.index || 0, 0, reorderedItem)

			// ACTUALIZAR
			props.onChange && props.onChange('products', tmpList)
			return tmpList
		})
	}

	// ABRIR MENU DE BÚSQUEDA
	const handleSearchProducts = (ev: MouseEvent<HTMLInputElement>) =>
		setOpenSearchProducts(ev.currentTarget)
	const closeSearchProducts = () => setOpenSearchProducts(null)

	// REMOVER PRODUCTOS
	const removeProduct = (index: number) => () => {
		// ELIMINAR
		const productsCopy = [...productsList]
		const filteredProducts = productsCopy.filter((_product: string, key: number) => index !== key)

		// ACTUALIZAR
		setProductList(filteredProducts)
		props.onChange && props.onChange('products', filteredProducts)
	}

	// CARGAR CATEGORÍA
	const setCategory = (ev: ChangeEvent<{ name?: string | undefined; value: unknown }>) => {
		// CERRAR
		closeSearchProducts()

		// SELECCIONAR
		const category: string = ev.target.value as string
		setSelectedCategory(category)

		// ASIGNAR A SLIDER
		const companyCategories: string[] | undefined = company?.categories
		if (companyCategories) {
			const products: string[] = companyProducts
				?.map((product: Product) => (product.category === category ? product.sku : false))
				.filter(Boolean) as string[]
			// ACTUALIZAR
			products.push('')
			setProductList(products)

			// ENVIAR
			props.onChange && props.onChange('products', products)
		}
	}

	// ALERTA DE PRODUCTOS
	const productsAlert = async () => {
		closeSearchProducts()

		// LEER PRODUCTOS
		const listCopy = [...productsList]
		let tmpProduct: Product | undefined

		// GUARDAR PRODUCTO
		const saveProduct = (_ev: React.ChangeEvent<{}>, product: string | Product | null) => {
			// AGREGAR
			if (product && typeof product !== 'string') tmpProduct = product
		}

		// MOSTRAR
		window.Alert({
			type: 'confirm',
			...lang.components.products.alert,
			onHide: () => window.hideAlert(),
			onConfirm: () => {
				// AGREGAR
				if (tmpProduct) {
					listCopy.unshift(tmpProduct.sku)
					setProductList(listCopy)

					// ENVIAR
					props.onChange && props.onChange('products', listCopy)
				}
			},
			customElements: (
				<div style={{ position: 'relative', marginTop: '10px' }}>
					<Autocomplete
						freeSolo
						id='product-search'
						options={companyProducts || []}
						getOptionLabel={(option) => (option ? option.title : '')}
						onChange={saveProduct}
						noOptionsText='Sin productos'
						renderInput={(params) => (
							<TextField
								{...params}
								label={lang.components.products.alert.title}
								margin='normal'
								variant='outlined'
								fullWidth
								InputProps={{ ...params.InputProps, type: 'text' }}
							/>
						)}
					/>
				</div>
			),
		})
	}

	// OBTENER TODOS LOS PRODUCTOS
	useCompanyProducts(setCompanyProducts, undefined, company?.id, true)

	return (
		<>
			<Input
				placeholder={lang.components.placeholder.products}
				required
				defaultValue={props.label}
				className={`${Styles.label} ${props.preview && Styles.labelPreview}`}
				id={`${props.name}_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
				onChange={props.onWrite && props.onWrite('label')}
			/>
			{props.required && props.preview && <span className={Styles.requiredSpan}>＊</span>}
			<input
				required
				onChange={props.onWrite && props.onWrite('helper')}
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={lang.components.helper}
				defaultValue={props.helper}
				id={`${props.name}_helper_${props.id}`}
			/>
			<DragDropContext onDragEnd={handleDragNDrop}>
				<div
					className={Styles.sliderContainer}
					style={props.preview ? { marginBottom: '25px' } : undefined}>
					<Droppable droppableId={`products_${props.id}`} direction='horizontal'>
						{(provided: DroppableProvided) => (
							<div className={Styles.slider} {...provided.droppableProps} ref={provided.innerRef}>
								{productsList.map((productId: string, key: number) => {
									// PRODUCTO
									let currentProduct:
										| Product
										| undefined = companyProducts?.find((product: Product) =>
										product ? product.sku === productId : false
									)
									// PRODUCTOS

									return (
										<Draggable
											index={key}
											draggableId={`product_${props.id}_${key}`}
											key={`product_${props.id}_${key}`}>
											{(provided, snapshot) => (
												<NaturalDragAnimation
													style={provided.draggableProps.style}
													snapshot={snapshot}>
													{(style: React.CSSProperties) => (
														<div
															ref={provided.innerRef}
															{...provided.draggableProps}
															{...provided.dragHandleProps}
															className={Styles.productItemDrag}
															style={style}>
															<span>
																{currentProduct
																	? currentProduct.title
																	: lang.components.products.addProduct}
															</span>
															<div
																className={Styles.product}
																onClick={currentProduct ? undefined : handleSearchProducts}>
																{currentProduct && (
																	<IconButton
																		onClick={removeProduct(key)}
																		className={Styles.productClose}>
																		<Close />
																	</IconButton>
																)}
																{productId ? (
																	<img
																		src={currentProduct?.picture[0]}
																		alt={currentProduct?.picture[0]}
																	/>
																) : (
																	<Add />
																)}
															</div>
														</div>
													)}
												</NaturalDragAnimation>
											)}
										</Draggable>
									)
								})}
								{provided.placeholder}
							</div>
						)}
					</Droppable>
				</div>
			</DragDropContext>
			<Menu
				keepMounted
				anchorEl={openSearchProducts}
				open={Boolean(openSearchProducts)}
				onClose={closeSearchProducts}
				id='products-menu'>
				<MenuItem>
					<FormControl fullWidth>
						<InputLabel id='category-select'>{lang.components.products.add[0]}</InputLabel>
						<Select
							fullWidth
							labelId='category-select'
							id='category-select'
							onChange={setCategory}
							value={selectedCategory}>
							{company?.categories?.map((category: string, key: number) => (
								<MenuItem key={`product_select_${key}`} value={category}>
									{category}
								</MenuItem>
							))}
						</Select>
					</FormControl>
				</MenuItem>
				<MenuItem onClick={productsAlert}>
					<Search style={{ marginRight: '10px' }} />
					{lang.components.products.add[1]}
				</MenuItem>
			</Menu>
		</>
	)
}

export default ProductSlider
