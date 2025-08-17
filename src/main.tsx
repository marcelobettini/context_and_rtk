import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './themes.css'
import Router from './Router.tsx'
import { UserProvider } from './context/UserContext.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>


    <UserProvider>
      <ThemeProvider>
        <Router />
      </ThemeProvider>
    </UserProvider>

  </StrictMode>,
)
