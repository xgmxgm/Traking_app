import { forwardRef, type ButtonHTMLAttributes } from 'react'

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

export const Button = forwardRef<HTMLButtonElement, IProps>(
	({ ...props }, ref) => (
		<button
			className='border rounded py-1 px-2 hover:bg-white hover:text-black transition-all cursor-pointer'
			{...props}
			ref={ref}
		></button>
	),
)
