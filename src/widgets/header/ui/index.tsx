import type { FC } from 'react'
import { Logo } from '@/shared/ui/logo'
import { useAuthContext } from '@/features/auth/context'
import { Button } from '@/shared/ui/button'

export const Header: FC = () => {
	const { isAuth, logout } = useAuthContext()

	return (
		<div className='flex items-center justify-between'>
			<Logo />

			{isAuth && <Button onClick={logout}>logout</Button>}
		</div>
	)
}
