import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type ThemeContextType = {
    theme: string
    setTheme: React.Dispatch<React.SetStateAction<string>>
    toggleTheme: () => void
    isDark: boolean
}
const ThemeContext = createContext<ThemeContextType | null>(null)

export const useTheme = () => {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error("el hook 'useTheme' debe ser utilizado dentro de un 'ThemeProvider'.")
    }
    return context
}

type Props = {
    children: ReactNode
}
export const ThemeProvider = ({ children }: Props) => {
    const [theme, setTheme] = useState("light")

    // Cargar tema guardado al inicializar (si existe)
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme")
        if (savedTheme) {
            setTheme(savedTheme)
            console.log("Tema cargado desde localStorage:", savedTheme)
        } else {
            // Detectar preferencia del sistema
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
            /*
            window.matchMedia() es una API nativa del navegador que permite consultar media queries desde JavaScript.Es como usar media queries en CSS, pero desde el código JavaScript -> "¿El usuario ha configurado su sistema operativo para usar modo oscuro?"
            matches devuelve un booleano
            */
            const initialTheme = prefersDark ? 'dark' : 'light'
            setTheme(initialTheme)
            localStorage.setItem("theme", initialTheme)
            console.log("Tema inicial basado en preferencias del sistema:", initialTheme)
        }
    }, [])

    // Aplicar clase al elemento 'body' cuando cambie el tema
    useEffect(() => {
        document.body.className = theme
    }, [theme])

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light'
        console.log('Cambiando tema de', theme, 'a', newTheme)
        setTheme(newTheme)
        localStorage.setItem("theme", newTheme)
        console.log("Tema guardado en localStorage:", newTheme)
    }

    const value = {
        theme,
        setTheme,
        toggleTheme,
        isDark: theme === "dark"
    }
    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )

}