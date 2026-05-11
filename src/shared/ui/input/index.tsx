import { forwardRef, type InputHTMLAttributes } from 'react'

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string
}

export const Input = forwardRef<HTMLInputElement, IProps>(
	({ label, ...props }, ref) => (
		<div className='flex flex-col gap-1'>
			{label && <label>{label}</label>}
			<input className='border rounded p-1' {...props} ref={ref} />
		</div>
	),
)
