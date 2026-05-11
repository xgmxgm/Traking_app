import { App } from './app'
import './shared/libs/firebase'
import './app/styles/globals.css'
import { StrictMode } from 'react'
import { store } from './app/store'
import { Provider } from 'react-redux'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './features/auth/provider'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<Provider store={store}>
			<AuthProvider>
				<App />
			</AuthProvider>
		</Provider>
	</StrictMode>,
)
