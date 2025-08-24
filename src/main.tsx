import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './themes.css'
import Router from './Router.tsx'
import { UserProvider } from './context/UserContext.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { Provider } from 'react-redux'
import { store } from './app/store.ts'
createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <Provider store={store}>

      <UserProvider>
        <ThemeProvider>
          <Router />
        </ThemeProvider>
      </UserProvider>
    </Provider>

  </StrictMode>,
)
