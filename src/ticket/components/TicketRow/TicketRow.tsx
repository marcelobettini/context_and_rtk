import { useAppDispatch } from '../../../app/hooks'
import type { Ticket } from '../../../types'
import { removeTicket } from '../../ticketsSlice'
import './TicketRow.css'
type Props = {
    ticket: Ticket

}
function TicketRow({ ticket }: Props) {
    const dispatch = useAppDispatch()
    const handleRemoveTicket = (id: string) => {
        console.log(id)
        dispatch(removeTicket(id))
    }
    return (
        <tr className='ticket-row'>
            <td>{ticket.producto}</td>
            <td>{ticket.descripcion}</td>
            <td>{ticket.estado}</td>
            <td><button onClick={() => handleRemoveTicket(ticket.id)}>❌</button></td>
        </tr>
    )
}
export default TicketRow