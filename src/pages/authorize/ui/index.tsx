import { Header } from '@/widgets/header'
import { SignIn, SignUp } from '@/features/auth'
import { useEffect, useState, type FC } from 'react'
import { useAuthContext } from '@/features/auth/context'

export const AuthorizePage: FC = () => {
	const [isSignIn, setIsSignIn] = useState<boolean>(true)
	const { user } = useAuthContext()

	useEffect(() => {
		console.log('authorize page user: ', user)
	})

	return (
		<div>
			<Header />
			{isSignIn ? <SignIn /> : <SignUp />}
		</div>
	)
}
