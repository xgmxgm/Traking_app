import { type FC } from 'react'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import { useAuthContext } from '../../context'
import { useForm, type SubmitHandler } from 'react-hook-form'

type IFormInputs = {
	email: string
	password: string
}

export const SignIn: FC = () => {
	const { handleSubmit, register, reset } = useForm<IFormInputs>()

	const { loginWithEmailAndPassword } = useAuthContext()

	const onSubmit: SubmitHandler<IFormInputs> = data => {
		loginWithEmailAndPassword(data.email, data.password)
		reset()
	}

	return (
		<div className='flex justify-center'>
			<div>
				<form
					onSubmit={handleSubmit(onSubmit)}
					className='flex flex-col gap-4 w-96'
				>
					<p>Sign In</p>
					<Input placeholder='Email...' {...register('email')} />
					<Input placeholder='Password...' {...register('password')} />
					<Button type='submit'>Sign in</Button>
				</form>
			</div>
		</div>
	)
}
