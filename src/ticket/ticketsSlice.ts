import type { Ticket } from "../types"
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import data from '../data/data.json'

// Estado inicial con loading y error
interface TicketState {
    tickets: Ticket[]
    loading: boolean  // Redux Toolkit recomienda 'loading' sobre 'isLoading'
    error: string | null
}

const initialState: TicketState = {
    tickets: data as Ticket[],
    loading: false,
    error: null,
}

// Thunk asíncrono estándar de Redux Toolkit
export const addTicket = createAsyncThunk(
    'tickets/add',  // Patrón estándar: 'feature/action'
    async (ticket: Ticket, { rejectWithValue }) => {
        try {


            // Simular delay de API
            await new Promise(resolve => setTimeout(resolve, 1000))

            // En una app real, aquí harías la llamada a la API
            // const response = await api.createTicket(ticket)
            // return response.data
            // throw new Error()
            return ticket

        } catch (error) {
            // Para errores no controlados
            return rejectWithValue('Error inesperado al crear el ticket')
        }
    }
)

const ticketsSlice = createSlice({
    name: "tickets",  // Nombre plural es más estándar
    initialState,
    reducers: {
        // Reducers síncronos estándar
        clearError: (state) => {
            state.error = null
        },

        // Reducer para eliminar ticket (ejemplo de operación síncrona)
        removeTicket: (state, action: PayloadAction<string>) => {
            state.tickets = state.tickets.filter(ticket => ticket.id !== action.payload)
        },

        // Reducer para cambiar el estado de un ticket (operación síncrona)
        updateTicketStatus: (state, action: PayloadAction<{ id: string; estado: Ticket["estado"] }>) => {
            const { id, estado } = action.payload
            const ticket = state.tickets.find(ticket => ticket.id === id)
            if (ticket) {
                ticket.estado = estado
            }
        }
    },

    // extraReducers con builder pattern (estándar de RTK)
    extraReducers: (builder) => {
        builder
            .addCase(addTicket.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(addTicket.fulfilled, (state, action) => {
                state.loading = false
                state.tickets.push(action.payload)
            })
            .addCase(addTicket.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })
    },
})

// Exportar las acciones generadas automáticamente
export const { clearError, removeTicket, updateTicketStatus } = ticketsSlice.actions

// Exportar el reducer como default
export default ticketsSlice.reducer

// Selectors siguiendo el patrón estándar de Redux Toolkit
export const selectAllTickets = (state: { ticket: TicketState }) => state.ticket.tickets
export const selectTicketsLoading = (state: { ticket: TicketState }) => state.ticket.loading
export const selectTicketsError = (state: { ticket: TicketState }) => state.ticket.error


