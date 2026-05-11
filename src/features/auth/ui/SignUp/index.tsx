import { type FC } from 'react'
import { useAuthContext } from '../../context'
import { useForm, type SubmitHandler } from 'react-hook-form'

type Inputs = {
	email: string
	password: string
}

export const SignUp: FC = () => {
	const { handleSubmit, register } = useForm<Inputs>()

	const { registerUserWithEmailAndPassword } = useAuthContext()

	const onSubmit: SubmitHandler<Inputs> = data =>
		registerUserWithEmailAndPassword(data.email, data.password)

	return (
		<div>
			<p>Sign Up</p>
			<form onSubmit={handleSubmit(onSubmit)}>
				<input {...register('email')} />
				<input {...register('password')} />
				<input type='submit' />
			</form>
		</div>
	)
}
