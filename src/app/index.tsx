import type { FC } from 'react'
import { RouterProvider } from 'react-router'
import { router } from '@/shared/libs/react-router-dom/route'

export const App: FC = () => {
	return <RouterProvider router={router} />
}
