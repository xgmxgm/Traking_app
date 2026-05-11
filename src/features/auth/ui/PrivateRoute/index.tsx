import { Navigate } from 'react-router'
import { useAuthContext } from '../../context'
import { type FC, type PropsWithChildren } from 'react'

type ProtectedRoute = {
	redirectPath?: string
}

export const PrivateRoute: FC<PropsWithChildren<ProtectedRoute>> = ({
	redirectPath = '/authorize',
	children,
}) => {
	const { user } = useAuthContext()

	if (typeof user === 'undefined') {
		return '...loading'
	}

	if (!user?.uid) {
		return <Navigate to={redirectPath} />
	}

	return children
}
