import type { IAuthContext } from '../type'
import { createContext, useContext } from 'react'

export const AuthContext = createContext<IAuthContext>({
	isAuth: false,
	registerUserWithEmailAndPassword: async () => await Promise.reject({}),
	loginWithEmailAndPassword: async () => await Promise.reject({}),
	logout: () => {},
})

export const useAuthContext = () => {
	return useContext<IAuthContext>(AuthContext)
}
