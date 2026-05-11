import { AuthContext } from '../context'
import { useEffect, useState, type FC, type PropsWithChildren } from 'react'
import {
	signOut,
	getAuth,
	type User,
	onAuthStateChanged,
	signInWithEmailAndPassword,
	createUserWithEmailAndPassword,
} from 'firebase/auth'

export const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
	const [isAuth, setIsAuth] = useState<boolean>(false)
	const auth = getAuth()
	const [user, setUser] = useState<User>()

	const registerUserWithEmailAndPassword = (
		email: string,
		password: string,
	) => {
		createUserWithEmailAndPassword(auth, email, password)
	}

	const loginWithEmailAndPassword = (email: string, password: string) => {
		signInWithEmailAndPassword(auth, email, password).then(() => {
			setIsAuth(true)
		})
	}

	const logout = async () => {
		await signOut(auth).then(() => {
			setIsAuth(false)
		})
	}

	useEffect(() => {
		onAuthStateChanged(auth, user => {
			if (user) {
				setUser(user)
			}
		})
	}, [auth, logout])

	return (
		<AuthContext.Provider
			value={{
				isAuth,
				loginWithEmailAndPassword,
				registerUserWithEmailAndPassword,
				logout,
				user,
			}}
		>
			{children}
		</AuthContext.Provider>
	)
}
