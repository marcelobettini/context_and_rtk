import { useUser } from '../../context/UserContext'
import './Login.css'
function Login() {
    const { user, setUser, saveUserToLocalStorage } = useUser()
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const username = formData.get('username')

        // Simulate login
        setUser(username as string)
        saveUserToLocalStorage(username as string)
    }
    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <p>User:{user}</p>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" />
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" />
                <button type="submit">Login</button>
            </form>
        </div>
    )
}
export default Login