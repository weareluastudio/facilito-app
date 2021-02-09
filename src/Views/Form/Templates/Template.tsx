// REACT
import React from 'react' // useState

// ESTILOS
import Styles from './Template.module.scss'

// HOOKS
import { useCompany } from 'Hooks/Context'
import CardTemplate from './../../../Components/CardTemplate/CardTemplate'

// RUTAS

// COMPONENTES

const Template = () => {
	// ESTADO
	// const [templates, setTemplates] = useState<Template[]>([])
	// const [contador, setContador] = useState<number>(0)

	// COMPANY
	const company = useCompany()

	// TEMPLATES TEMPORALES
	const tempTmp: Template[] = [
		{
			title: 'Event Registration',
			image: 'https://www.cssdesignawards.com/articles/2016/201601/article277/20160121205325.jpg',
			conf: {
				url: '',
			},
		},
		{
			title: 'Event Feefback',
			image: 'https://miro.medium.com/max/3200/1*t8dFBveZe-TVjhtZkppevg.jpeg',
			conf: {
				url: '',
			},
		},
		{
			title: 'Order form',
			image:
				'https://mir-s3-cdn-cf.behance.net/project_modules/1400/1498a560273889.5a4e956b3a325.jpg',
			conf: {
				url: '',
			},
		},
		{
			title: 'Job Aplication',
			image:
				'https://mir-s3-cdn-cf.behance.net/projects/404/265bd479473185.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
			conf: {
				url: '',
			},
		},
		{
			title: 'Menu Restaurant',
			image:
				'https://damiandrozdowicz.com/cms/resources/modern-web-design-inspiration-culture-pl-w800.png',
			conf: {
				url: '',
			},
		},
	]
	// setTemplates([...tempTmp])
	console.log(tempTmp)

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
					<p>Start with a template</p>
					<div className={Styles.cont_templates}>
						{tempTmp.map((template: Template, index: number) => {
							return (
								<div className={Styles.container_template} key={index}>
									<img src={template.image} alt={template.title} />
									<p>{template.title}</p>
								</div>
							)
						})}
					</div>
				</div>
			</section>
			<section className={Styles.body}>
				<h1>Plantillas recientes</h1>
				<div className={Styles.cont_temp}>
					{tempTmp.map((template: Template, index: number) => {
						return (
							<CardTemplate
								key={index}
								image={template.image}
								title={template.title}
								style={{ marginRight: '30px', marginBottom: '30px' }}
								// id={template.}
							/>
						)
					})}
				</div>
			</section>
		</div>
	)
}

export default Template
