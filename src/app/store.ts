import { configureStore } from "@reduxjs/toolkit"
import ticketReducer from "../ticket/ticketsSlice"
export const store = configureStore({
    reducer: {
        ticket: ticketReducer // Add your reducers here
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


