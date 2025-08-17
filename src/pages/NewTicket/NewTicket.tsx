import './NewTicket.css'
function NewTicket() {

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        for (const [field, value] of formData.entries()) {
            console.log(`Field: ${field}, Value: ${value}`)
        }
    }

    return (
        <div className="new-ticket-container">
            <form className="new-ticket-form" onSubmit={handleSubmit}>
                <label htmlFor="productName">Producto:</label>
                <input type="text" id="productName" name="productName" />
                <label htmlFor="issue">Problema:</label>
                <textarea id="issue" name="issue"></textarea>
                <label htmlFor="userName">Nombre usuario:</label>
                <input type="text" id="userName" name="userName" />
                <label htmlFor="userEmail">Email:</label>
                <input type="email" id="userEmail" name="userEmail" />
                <label htmlFor="phone">Teléfono:</label>
                <input type="tel" id="phone" name="phone" />

                <button type="submit">Crear</button>
            </form>
        </div>
    )
}
export default NewTicket