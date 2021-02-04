// REACT
import React, { useState, useEffect, useRef, MutableRefObject } from 'react'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import InputForm from 'Components/InputForm/InputForm'
import TextareaForm from 'Components/InputForm/TextareaForm'
import SelectForm from 'Components/InputForm/SelectForm'

// MATERIAL UI
import Business from '@material-ui/icons/Business'
import { Add, Clear, Delete, KeyboardBackspace, Save } from '@material-ui/icons'
import { Switch } from '@material-ui/core'
import { Image } from '@material-ui/icons'

// UTILS
import savePicture from 'Utils/Storage'
import { saveProduct } from 'Utils/Products'
import { addBusinessCategory, addBusinessProducts } from 'Utils/Business'

// LENGUAJE
import { useBadge, useCompany, useStrings } from 'Hooks/Context'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// ESTILOS
import Styles from './Create.module.scss'

// HOOKS
import { useSetCompanyCtx } from 'Hooks/Context'

// COMPONENTE
const Create = () => {
	// ESTADO
	const [producto, setProducto] = useState<Product>({
		sku: '',
		title: '',
		description: '',
		category: '',
		picture: [],
		price: 0,
		isPromo: false,
		unit: 1,
		unitName: '',
		count: 0,
		stockOption: 'inf',
		active: true,
		featured: false,
	})
	const [category, setCategory] = useState<boolean>(false)
	const [categoryName, setCategoryName] = useState<any>({ value: '' })
	const [images, setImages] = useState<string[]>([])
	const [stock, setStock] = useState<string>('inf')
	const [categories, setCategories] = useState<string[]>([])
	const [extras, setExtras] = useState<Extra[]>([])

	// REFERENCIAS
	const loading: MutableRefObject<boolean> = useRef(false)

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()
	const setCompany = useSetCompanyCtx()
	const badge = useBadge()

	useEffect(() => {
		if (company && company.categories) {
			setCategories(company.categories)
		}
	}, [company, categories])

	useEffect(() => {
		let time: any = null
		if (loading.current === true)
			time = setTimeout(() => {
				history.push(ROUTES.products)
			}, 500)
		return () => {
			if (time) clearTimeout(time)
		}
	}, [company, history])

	// ENVIAR A VISITOR
	const sendCreate = () => {
		history.push(ROUTES.products)
	}

	// EVALUAR Y SETEAR LOS DATOS A GUARDAR
	const computeProduct = async (value: any, name: string) => {
		let val: any = ''
		if (value === 'inf' || value === 'lim' || value === 'ctn') {
			val = value
		} else {
			val = value.target.value
		}

		switch (name) {
			case 'title':
				setProducto((state: any) => {
					state.title = val
					return state
				})
				break
			case 'descript':
				setProducto((state) => {
					state.description = val
					return state
				})
				break
			case 'category':
				setProducto((state) => {
					state.category = val
					return state
				})
				break
			case 'picture':
				const numberFiles: number = value.target.files.length
				if (numberFiles <= 4) {
					const files = value.target.files

					for (let i: number = 0; i < numberFiles; i++) {
						if (company && company.id)
							await savePicture(files[i], company.id, `${producto.sku}_${i}`, 'products').then(
								(url: string) => {
									const urls: string[] = images
									urls.push(url)
									setImages([...urls])
								}
							)
					}
					setProducto((state) => {
						state.picture = images
						return state
					})
				} else {
					window.Alert({
						title: 'Máximo de imagenes',
						body: 'No puedes elegir mas de 4 imagenes.',
						type: 'confirm',
					})
					return
				}
				break
			case 'price':
				setProducto((state) => {
					state.price = parseFloat(val)
					return state
				})
				break
			case 'promoPrice':
				setProducto((state) => {
					state.promoPrice = parseFloat(val)
					return state
				})
				break
			case 'unit':
				setProducto((state) => {
					state.unit = val
					return state
				})
				break
			case 'unitName':
				setProducto((state) => {
					state.unitName = val
					return state
				})
				break
			case 'sku':
				setProducto((state) => {
					state.sku = val
					return state
				})
				break
			case 'count':
				setProducto((state) => {
					state.count = parseInt(val)
					return state
				})
				break
			case 'stockOption':
				if (value === 'inf' || value === 'lim' || value === 'ctn') {
					setStock(val)
					setProducto((state) => {
						state.stockOption = val
						return state
					})
				}
				break
			case 'active':
				setProducto((state) => {
					state.active = val
					return state
				})
				break
			case 'featured':
				setProducto((state) => {
					state.featured = val
					return state
				})
				break
		}
		// console.log(producto)
	}

	// Nueva categoria
	const newCategory = (e: any) => setCategoryName({ value: e.target.value.trim() })

	// SETEAR LA NUEVA CATEGORIA
	const setNewCategory = () => {
		const tmp = categories
		categories.push(categoryName.value)
		setCategories(tmp)
		addBusinessCategory(categoryName.value, company?.id || '')
		window.Alert({
			title: 'Categoria creada con exito',
			body: `La categoria "${categoryName.value}" se creo correctamente`,
			type: 'confirm',
			onConfirm: () => {
				setCategory(false)
			},
		})
	}

	// QUITAR LA OPCION DE CATEGORIA
	const unsetCategory = () => {
		setCategory(false)
		setCategoryName({ value: '' })
	}

	// Activar categoria
	const activeCategory = () => setCategory(true)

	// CAMBIAR LOS ACTIVOS BOOLEANOS
	const computeActive = (e: any, name: string) => {
		const val: boolean = e.target.checked
		switch (name) {
			case 'isPromo':
				setProducto((state) => {
					state.isPromo = val
					return state
				})
				break
			case 'active':
				setProducto((state) => {
					state.active = val
					return state
				})
				break
			case 'featured':
				setProducto((state) => {
					state.featured = val
					return state
				})
				break
		}
	}

	// GUARDAR EL PRODUCTO
	const saveDataProduct = () => {
		setProducto((state) => {
			state.extras = extras
			state.picture = images
			return state
		})

		const companyTmp: Business | null = company ? { ...company } : null

		// VALIDAR EL PRODUCTO
		if (producto.title === '' || producto.sku === '') {
			window.Alert({
				title: 'Faltan campos por completar',
				body: 'El producto debe tener un titulo y SKU obligatorio',
				type: 'error',
			})
		} else if (producto.stockOption === 'lim' && producto.count === 0) {
			window.Alert({
				title: 'Error en el stock',
				body: 'Añade un stock o cambialo a inifinito',
				type: 'error',
			})
		} else if (producto.price === 0) {
			window.Alert({
				title: 'Coloca un precio al producto',
				body: 'Añade un precio que sea diferente de "0.00"',
				type: 'error',
			})
		} else {
			window.Alert({
				title: 'Producto guardado correctamente',
				body: 'Tu producto se guardo exitosamente',
				type: 'confirm',
				onConfirm: () => {
					saveProduct(producto, company?.id).then((id?: string) => {
						if (id) {
							addBusinessProducts(id, company?.id || '')
							if (companyTmp) {
								companyTmp.products?.push(id)
								loading.current = true
								setCompany(companyTmp)
							}
						}
					})
				},
			})
		}
	}

	// AñADIR UN NUEVO EXTRA
	const addNewExtra = () => {
		const extraTMP: Extra = {
			title: '',
			type: 3,
			required: false,
			options: [{ name: '', value: '' }],
		}
		const ex: Extra[] = extras
		ex.push(extraTMP)
		setExtras([...ex])
	}

	// AñADIR UN NUEVO OPCIONAL A UN EXTRA
	const addNewOptionalExtra = (index: number) => () => {
		const op: ExtraOpcional = { name: '', value: '' }
		const tmp: Extra[] = extras
		tmp[index].options.push(op)
		setExtras([...tmp])
	}

	// ELIMINAR UNA EXTRA
	const deleteExtra = (key: string) => () => {
		const extrasTMP: Extra[] = extras.filter(function (e: Extra, index: number) {
			return `${e.title}_${e.type}_${index}` !== key
		})
		setExtras([...extrasTMP])
	}

	// ELIMINAR OPCIONAL DE UN EXTRA
	const deleteOptionalExtra = (key: string, i: number) => () => {
		const tmp = extras
		const opTmp: ExtraOpcional[] = tmp[i].options.filter(function (
			e: ExtraOpcional,
			index: number
		) {
			return `${e.name}_${e.value}_${i}_${index}` !== key
		})
		tmp[i].options = opTmp
		setExtras([...tmp])
	}

	// COMPUTAR LOS DATOS DEL LOS EXTRAS
	const computeDataExtras = (e: any, type: 'title' | 'type' | 'required', key: number) => {
		let val: any = ''
		val = e.target.value

		switch (type) {
			case 'title':
				setExtras((state) => {
					state[key].title = val
					return state
				})
				break
			case 'type':
				const tmpEx = extras.map((ex: Extra, i: number) => {
					if (i === key) ex.type = Number(val)
					return ex
				})
				setExtras([...tmpEx])
				break
			case 'required':
				val = e.target.checked
				setExtras((state) => {
					state[key].required = val
					return state
				})
				break
		}
	}

	// COMPUTAR LOS DATOS DE LOS OPCIONALES EXTRAS
	const computeDataOptional = (e: any, type: 'name' | 'value', key1: number, key2: number) => {
		let val: any = ''
		val = e.target.value

		switch (type) {
			case 'name':
				setExtras((state) => {
					state[key1].options[key2].name = val
					return state
				})
				break
			case 'value':
				setExtras((state) => {
					state[key1].options[key2].value = val
					return state
				})
				break
		}
	}

	// ELIMINAR UNA IMAGEN
	const deleteImg = (id: string) => () => {
		const imagesTmp: string[] = images.filter(function (img: string, index: number) {
			return `${img}_${index}` !== id
		})
		setImages(imagesTmp)
	}

	// CAMBIAR ESTADO
	// const chageState = () => () => {

	// }

	return (
		<div className={Styles.container}>
			<section
				className={Styles.header}
				style={{
					background:
						company && company.background
							? company.background
							: 'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
				}}>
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
					onClick={saveDataProduct}
					color='#FFFFFF'
					background='#F0F0F01a'
				/>
			</section>

			{/* DIV CENTER */}

			<div className={Styles.div_center}>
				<div className={Styles.div_sections}>
					<div className={Styles.info_product}>
						<InputForm
							name={lang.create_product.title}
							placeholder='Añade el titulo de tu producto'
							onChange={(e: any) => computeProduct(e, 'title')}
						/>
						<TextareaForm
							width='100%'
							name={lang.create_product.description}
							placeholder='Añade una descripcion a tu producto'
							onChange={(e: any) => computeProduct(e, 'descript')}
						/>
						<div className={Styles.cont_input_info}>
							<SelectForm
								name={lang.create_product.categori}
								onChange={(e: any) => computeProduct(e, 'category')}
								options={categories.map((category: string) => {
									return { name: category, value: category }
								})}
								width='70%'
								selectDefault='Sin categoria'
							/>
							<ButtonFA
								name={lang.create_product.add}
								background='#1AA5BB'
								color='#fff'
								onClick={activeCategory}
								icon={<Add />}
								className={Styles.button_extra_styles}
							/>
						</div>
						<hr style={{ display: category === false ? 'none' : 'flex' }} />
						<div
							className={`${Styles.cont_input_info} ${Styles.cont_input_info_add}`}
							style={{ display: category === false ? 'none' : 'flex' }}>
							<InputForm
								name={lang.create_product.new_categori}
								placeholder='Añade el titulo de tu nueva categoria'
								onChange={(e: any) => newCategory(e)}
								width='70%'
							/>
							<div className={Styles.cont_buttons_category}>
								<div className={Styles.button_save_category} onClick={setNewCategory}>
									<Save />
								</div>
								<div className={Styles.button_delete_category} onClick={unsetCategory}>
									<Clear />
								</div>
							</div>
						</div>
					</div>

					{/* EXTRAS */}

					<div className={Styles.cont_extras}>
						<div className={Styles.extra_title}>
							<h3>{lang.create_product.add_extras}</h3>
							<ButtonFA
								name={lang.create_product.add}
								background='#1AA5BB'
								color='#fff'
								onClick={addNewExtra}
								className={Styles.button_extra_styles}
								icon={<Add />}
							/>
						</div>
						{extras.map((extra: Extra, i: number) => {
							return (
								<div
									className={Styles.cont_extra_complete}
									key={`${extra.title}_${extra.type}_${i}`}>
									<div className={Styles.cont_extra}>
										<InputForm
											name={lang.components.tooltips.title}
											placeholder='Añade el titulo a tu extra'
											onChange={(e: any) => computeDataExtras(e, 'title', i)}
											width='30%'
											defaultValue={extra.title}
										/>
										<SelectForm
											name={lang.create_product.united}
											onChange={(e: any) => computeDataExtras(e, 'type', i)}
											width='30%'
											defautlValue={extra.type + ''}
											options={[
												{ name: lang.create_product.option_unique, value: 0 },
												{ name: lang.create_product.option_multiple, value: 1 },
												{ name: lang.create_product.cant, value: 2 },
											]}
										/>
										{extra.type === 2 ? (
											<InputForm
												name={lang.create_product.cant}
												placeholder='0'
												onChange={(e: any) => computeDataExtras(e, 'title', i)}
												width='10%'
												defaultValue={extra.title}
											/>
										) : (
											''
										)}
										<div className={Styles.extra_required}>
											<p>Obligatorio</p>
											<Switch
												color='primary'
												onChange={(e: any) => computeDataExtras(e, 'required', i)}
												defaultChecked={extra.required}
											/>
										</div>
										<Delete
											onClick={deleteExtra(`${extra.title}_${extra.type}_${i}`)}
											className={Styles.button_delete}
										/>
									</div>
									<div className={Styles.extra_options}>
										{extra.options.map((option: ExtraOpcional, j: number) => {
											return (
												<div
													className={Styles.option}
													key={`${option.name}_${option.value}_${i}_${j}`}>
													<InputForm
														name='Nombre'
														placeholder='Nombre del opcional'
														onChange={(e: any) => computeDataOptional(e, 'name', i, j)}
														width='40%'
														defaultValue={option.name}
													/>
													<InputForm
														name='Valor'
														placeholder='Valor'
														onChange={(e: any) => computeDataOptional(e, 'value', i, j)}
														width='30%'
														defaultValue={option.value}
													/>
													<ButtonFA
														background='#1AA5BB'
														color='#fff'
														onClick={addNewOptionalExtra(i)}
														className={Styles.button_extra_styles}
														icon={<Add />}
													/>
													<ButtonFA
														background='red'
														color='#fff'
														onClick={deleteOptionalExtra(
															`${option.name}_${option.value}_${i}_${j}`,
															i
														)}
														className={Styles.button_extra_styles}
														icon={<Delete />}
													/>
												</div>
											)
										})}
									</div>
								</div>
							)
						})}
					</div>
					<div className={Styles.cont_price}>
						<InputForm
							name={lang.create_product.price_product}
							placeholder={`${badge}0.00`}
							onChange={(e: any) => computeProduct(e, 'price')}
							type='number'
							width='38%'
						/>
						<InputForm
							name={lang.create_product.price_promo}
							placeholder={`${badge}0.00`}
							onChange={(e: any) => computeProduct(e, 'promoPrice')}
							type='number'
							width='38%'
						/>
						<div className={Styles.cont_swtich} style={{ width: '20%' }}>
							<Switch
								color='primary'
								onChange={(e: any) => computeActive(e, 'isPromo')}
								defaultChecked={producto.isPromo}
							/>{' '}
							<p>Activar</p>
						</div>
					</div>
					<div className={Styles.cont_united}>
						<SelectForm
							name={lang.create_product.united}
							onChange={(e: any) => computeProduct(e, 'unit')}
							width='20%'
							defautlValue='1'
							options={[
								{ name: '1 unidad', value: 1 },
								{ name: '1/2 unidad', value: 0.5 },
								{ name: '1/4 unidad', value: 0.25 },
							]}
						/>
						<InputForm
							name={lang.create_product.united_name}
							placeholder='Kilo'
							onChange={(e: any) => computeProduct(e, 'unitName')}
							width='30%'
						/>
						<InputForm
							name={lang.create_product.SKU}
							placeholder='F6C0045'
							onChange={(e: any) => computeProduct(e, 'sku')}
							width='40%'
						/>
					</div>
					<div className={Styles.cont_stock}>
						<InputForm
							name={lang.create_product.stock}
							placeholder='0.00'
							onChange={(e: any) => computeProduct(e, 'count')}
							width='30%'
							type='number'
						/>
						<div
							className={Styles.stock_select}
							onClick={() => computeProduct('inf', 'stockOption')}
							style={{
								color: stock === 'inf' ? '#fff' : '#000',
								background: stock === 'inf' ? '#511f73' : '#fff',
							}}>
							<p>{lang.create_product.stock_infinite}</p>
						</div>
						<div
							className={Styles.stock_select}
							onClick={() => computeProduct('lim', 'stockOption')}
							style={{
								color: stock === 'lim' ? '#fff' : '#000',
								background: stock === 'lim' ? '#511f73' : '#fff',
							}}>
							<p>{lang.create_product.stock_limited}</p>
						</div>
						<div
							className={Styles.stock_select}
							onClick={() => computeProduct('ctn', 'stockOption')}
							style={{
								color: stock === 'ctn' ? '#fff' : '#000',
								background: stock === 'ctn' ? '#511f73' : '#fff',
							}}>
							<p>{lang.create_product.stock_no}</p>
						</div>
					</div>
				</div>
				<div className={Styles.cont_data}>
					<div className={Styles.picture_product}>
						<div className={Styles.title}>
							<Image />
							{lang.create_product.picture_product}
						</div>
						<div className={Styles.cont_images}>
							{images.length > 0 ? (
								images.map((image: string, index: number) => {
									console.log('images', images)
									return (
										<div
											key={index}
											className={Styles.cont_img_delete}
											style={{
												width:
													images.length === 1
														? '100%'
														: images.length === 2 && (index === 0 || index === 1)
														? '100%'
														: images.length === 3 && index === 0
														? '100%'
														: '48%',
												height: images.length === 1 ? '100%' : '48%',
												borderRadius: '8px',
											}}>
											<Clear
												className={Styles.eliminar_img}
												onClick={deleteImg(`${image}_${index}`)}
											/>
											<img
												src={image}
												alt={`photo_product_${index}`}
												style={{
													width: '100%',
													height: '100%',
													borderRadius: '8px',
												}}
											/>
										</div>
									)
								})
							) : (
								<img
									src='https://www.allianceplast.com/wp-content/uploads/2017/11/no-image.png'
									alt='sin_foto'
									style={{ width: '100%', height: '100%' }}
								/>
							)}
						</div>
						<p>{lang.create_product.recomendate_picture}</p>
						<p>{lang.create_product.size_max}</p>
						<label htmlFor='user_image'>{lang.create_product.replace_picture}</label>
						<input
							type='file'
							accept='image/*'
							multiple={true}
							id='user_image'
							style={{ display: 'none' }}
							onChange={(e: any) => computeProduct(e, 'picture')}
						/>
					</div>
					<div className={Styles.cont_state}>
						<p style={{ fontWeight: 'bold' }}>{lang.create_product.state}</p>
						<div className={Styles.cont_swtich}>
							<Switch
								color='primary'
								onChange={(e: any) => computeActive(e, 'active')}
								defaultChecked={producto.active}
							/>{' '}
							<p>Activo</p>
						</div>
						<p>{lang.create_product.the_products}</p>
						<hr />
						<p style={{ fontWeight: 'bold' }}>{lang.create_product.product_desta}</p>
						<div className={Styles.cont_swtich}>
							<Switch
								color='primary'
								onChange={(e: any) => computeActive(e, 'featured')}
								defaultChecked={producto.featured}
							/>
							<p>Activo</p>
						</div>
						<p>{lang.create_product.the_products_desta}</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Create
