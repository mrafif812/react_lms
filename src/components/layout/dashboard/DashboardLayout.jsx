import {Outlet} from 'react-router'
import {DashboardSideBar} from './DashboardSideBar'
import {DashboardTopbar} from './DashboardTopbar'

export function DashboardLayout() {
    return (
        <div className='bg-card min-h-screen'>
            <DashboardTopbar />
            <div className='flex gap-7 max-w-[1320px] mx-auto mt-25'>
                <aside className='lg:w-[15%] hidden lg:block rounded-xl shadow-xl border border-secondary'>
                    <DashboardSideBar />
                </aside>
                <main className='bg-white flex-2 mx-4 lg:mx-0 rounded-xl shadow-xl border border-secondary'>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
