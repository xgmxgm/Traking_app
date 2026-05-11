import { Header } from '@/widgets/header'
import { useEffect, type FC } from 'react'
import { useAuthContext } from '@/features/auth/context'

export const HomePage: FC = () => {
	const { user } = useAuthContext()

	useEffect(() => {
		console.log('home page user: ', user)
	})

	return (
		<div>
			<Header />
			<div>Home page</div>
		</div>
	)
}
