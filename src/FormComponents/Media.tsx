// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// ICONOS
import SlideshowRounded from '@material-ui/icons/SlideshowRounded'
import ImageOutlined from '@material-ui/icons/ImageOutlined'

// HOOKS
import { useStrings } from 'Hooks/Context'

// PROPIEDADES
interface FormMediaProps extends BlockComponent {
	isVideo?: boolean
}

const FormMedia: React.FC<FormMediaProps> = (props: FormMediaProps) => {
	//  STRINGS
	const lang = useStrings()

	return (
		<>
			<label className={Styles.mediaLabel} htmlFor={`media_${props.id}`}>
				{props.isVideo ? <SlideshowRounded /> : <ImageOutlined />}
				<p>{lang.components.media.label}</p>
			</label>
			<input
				style={{ display: 'none' }}
				id={`media_${props.id}`}
				type='file'
				multiple={false}
				accept={props.isVideo ? 'video/mp4,video/x-m4v,video/*' : 'image/*'}
			/>
			<input
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={props.alt}
				id={`media_helper_${props.id}`}
			/>
		</>
	)
}

export default FormMedia
