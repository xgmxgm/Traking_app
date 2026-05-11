import type { User } from 'firebase/auth'

export interface IAuthContext {
	isAuth: boolean
	loginWithEmailAndPassword: (email: string, password: string) => void
	registerUserWithEmailAndPassword: (email: string, password: string) => void
	logout: () => void
	user?: User
}
