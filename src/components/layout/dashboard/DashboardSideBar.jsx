import {BanknoteArrowDown, BookCheck, CircleGauge, Clipboard, Grip, LayoutDashboardIcon, Settings, Users} from 'lucide-react'
import {Link} from 'react-router'

export function DashboardSideBar() {
    return (
        <>
            <aside className='bg-white h-screen rounded-lg'>
                <nav>
                    <ul>
                        <li className='border-b border-secondary'>
                            <Link to='/dashboard'>
                                <span className='flex items-center gap-2 text-primary text-sm font-medium py-3 px-4 hover:bg-secondary rounded-md'>
                                    <Grip size={20} />
                                    <span>Dashboard</span>
                                </span>
                            </Link>
                        </li>
                        <li className='border-b border-secondary'>
                            <Link to='/dashboard'>
                                <span className='flex items-center gap-2 text-primary text-sm font-medium py-3 px-4 hover:bg-secondary rounded-md'>
                                    <BookCheck size={20} />
                                    <span>Course Manager</span>
                                </span>
                            </Link>
                        </li>
                        <li className='border-b border-secondary'>
                            <Link to='/dashboard'>
                                <span className='flex items-center gap-2 text-primary text-sm font-medium py-3 px-4 hover:bg-secondary rounded-md'>
                                    <Clipboard size={20} />
                                    <span>Sales Report</span>
                                </span>
                            </Link>
                        </li>
                        <li className='border-b border-secondary'>
                            <Link to='/dashboard'>
                                <span className='flex items-center gap-2 text-primary text-sm font-medium py-3 px-4 hover:bg-secondary rounded-md'>
                                    <BanknoteArrowDown size={20} />
                                    <span>Payout Report</span>
                                </span>
                            </Link>
                        </li>
                        <li className='border-b border-secondary'>
                            <Link to='/dashboard'>
                                <span className='flex items-center gap-2 text-primary text-sm font-medium py-3 px-4 hover:bg-secondary rounded-md'>
                                    <Settings size={20} />
                                    <span>Payout Settings</span>
                                </span>
                            </Link>
                        </li>
                        <li className='border-b border-secondary'>
                            <Link to='/dashboard'>
                                <span className='flex items-center gap-2 text-primary text-sm font-medium py-3 px-4 hover:bg-secondary rounded-md'>
                                    <Users size={20} />
                                    <span>Enrolled Students</span>
                                </span>
                            </Link>
                        </li>
                    </ul>
                </nav>
            </aside>
        </>
    )
}
