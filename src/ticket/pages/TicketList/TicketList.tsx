// import type { Ticket as TicketType } from '../../types'
import { useAppSelector } from '../../../app/hooks'
import type { Ticket } from '../../../types'
import TicketRow from '../../components/TicketRow/TicketRow'
import './TicketList.css'
function TicketList() {
    const { tickets } = useAppSelector(({ ticket }) => ticket)
    console.log(tickets)
    return (
        <div>
            <table className='ticket-table'>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Descripción</th>
                        <th>Estado</th>
                        <th>Borrar</th>

                    </tr>
                </thead>
                <tbody>
                    {tickets.map((ticket: Ticket) => (
                        <TicketRow
                            key={ticket.id}
                            ticket={ticket}
                        // ticket={{ ...ticket, estado: ticket.estado as TicketType['estado'] }}

                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default TicketList
