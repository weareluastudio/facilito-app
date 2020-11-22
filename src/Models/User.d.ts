interface User {
	role?: 'admin' | 'user'
	uid: string
	email: string
	provider: string // 'password' | 'google.com' | 'facebook.com'
	name: string
	phone: string | null
	picture: string | null
}
