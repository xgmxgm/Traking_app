import type { FC } from 'react'

export const Logo: FC = () => {
	return (
		<div className='flex items-end gap-1 font-semibold'>
			<p className='text-2xl'>Traking app</p>
			<p className='text-red-400'>by XGM</p>
		</div>
	)
}
