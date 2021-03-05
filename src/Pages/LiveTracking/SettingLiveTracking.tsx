// REACT
import React from 'react'
import { RouteComponentProps } from 'react-router-dom';

// VISTAS
import Setting from 'Views/LiveTracking/Setting'

const SettingLiveTracking: React.FC<RouteComponentProps> = (props: RouteComponentProps) => {
	return <Setting  {...props}/>
}

export default SettingLiveTracking