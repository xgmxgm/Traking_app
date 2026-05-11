import { HomePage } from '@/pages/home'
import { PrivateRoute } from '@/features/auth'
import { AuthorizePage } from '@/pages/authorize'
import { NotFoundPage } from '@/pages/notFound/ui'
import { createBrowserRouter } from 'react-router'

export let router = createBrowserRouter([
	{
		path: '/',
		element: (
			<PrivateRoute>
				<HomePage />
			</PrivateRoute>
		),
	},
	{ path: '/authorize', Component: AuthorizePage },
	{ path: '*', Component: NotFoundPage },
])
