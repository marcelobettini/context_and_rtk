import TicketList from './pages/TicketList/TicketList.tsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import MainLayout from './pages/MainLayout/MainLayout.tsx'
import { useUser } from './context/UserContext.tsx'
import Login from './pages/Login/Login.tsx'
import ErrorPage from './pages/ErrorPage/ErrorPage.tsx'
import NewTicket from './pages/NewTicket/NewTicket.tsx'

function Router() {
    const { user } = useUser()
    return (
        <BrowserRouter>
            <Routes>
                {user ?
                    <Route path='/' element={<MainLayout />} >
                        <Route path='ticket' element={<TicketList />} />
                        <Route path='newticket' element={<NewTicket />} />
                    </Route>
                    :
                    <Route path='/' element={<Login />} />
                }
                <Route path='*' element={<ErrorPage />} />

            </Routes>
        </BrowserRouter>
    )
}

export default Router