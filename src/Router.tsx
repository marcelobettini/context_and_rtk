import TicketList from './ticket/pages/TicketList/TicketList.tsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import MainLayout from './common/pages/MainLayout/MainLayout.tsx'
import { useUser } from './context/UserContext.tsx'
import Login from './common/pages/Login/Login.tsx'
import ErrorPage from './common/pages/ErrorPage/ErrorPage.tsx'
import NewTicket from './ticket/pages/NewTicket/NewTicket.tsx'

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