
import './App.css'
import { ThemeProvider } from './context/ThemeContext'
import Header from './components/header/Header'
import MainContent from './components/MainContent/MainContent'
import Footer from './components/Footer/Footer'
import './themes.css'

function App() {

  return (
    <ThemeProvider>
      <Header />
      <MainContent />
      <Footer />

    </ThemeProvider>
  )
}

export default App
