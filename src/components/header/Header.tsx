import { useTheme } from "../../context/ThemeContext"
import ThemeToggle from "../ThemeToggle/ThemeToggle"

function Header() {
    const { isDark } = useTheme()

    return (
        <header className="card" style={{ marginBottom: '1rem' }}>
            <nav style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span className="text-secondary">
                        Modo: {isDark ? 'Oscuro' : 'Claro'}
                    </span>
                </div>
                <ThemeToggle />
                <h1 className="text-primary">Mi Aplicación</h1>
            </nav>
        </header>
    )
}



export default Header