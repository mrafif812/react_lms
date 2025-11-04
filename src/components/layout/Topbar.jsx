import {Search, ShoppingCart, Menu, MoveRight, Heart, Bell, User} from 'lucide-react'
import {useState} from 'react'
import {NavLink} from 'react-router'
import {Dropdown} from './Dropdown'

export function Topbar() {
    const [toggleSearch, setToggleSearch] = useState(false)
    function toggleSearchBarHandler() {
        console.log(toggleSearch)
        setToggleSearch(!toggleSearch)
    }
    return (
        <nav className='bg-white shadow-sm'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex items-center justify-between h-16'>
                    <div className='flex items-center'>
                        {/* Logo */}
                        <div className='flex items-center'>
                            <div className='flex items-center space-x-2'>
                                <div className='w-8 h-8 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center'>
                                    <span className='text-white font-bold text-xl'>A</span>
                                </div>
                                <span className='text-2xl font-semibold text-gray-900'>
                                    academy
                                </span>
                            </div>
                        </div>

                        {/* Center Section - Courses Button and Search */}
                        <div className='flex items-center space-x-4 ml-10'>
                            <div className="space-x-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors relative group before:content-[''] before:absolute before:inset-x-0 before:top-full before:h-1 before:bg-transparent">
                                <div className='flex items-center'>
                                    <Menu size={20} />
                                    <span className='font-medium'>Courses</span>
                                </div>

                                {/* Main Dropdown */}
                                <div className='absolute left-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200 z-50'>
                                    <div className='relative group/sub'>
                                        {/* First Link with Submenu */}
                                        <a
                                            href='#'
                                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 relative sub-group before:content-[''] before:absolute before:inset-y-0 before:right-0 before:w-1 before:bg-transparent"
                                        >
                                            Link 1
                                        </a>
                                        {/* Submenu */}
                                        <div className='absolute left-full top-0 ml-0 w-40 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-opacity duration-200 z-50'>
                                            <a
                                                href='#'
                                                className='block px-4 py-2 text-gray-700 hover:bg-gray-100'
                                            >
                                                Sub Link 1
                                            </a>
                                            <a
                                                href='#'
                                                className='block px-4 py-2 text-gray-700 hover:bg-gray-100'
                                            >
                                                Sub Link 2
                                            </a>
                                            <a
                                                href='#'
                                                className='block px-4 py-2 text-gray-700 hover:bg-gray-100'
                                            >
                                                Sub Link 3
                                            </a>
                                        </div>
                                    </div>
                                    <a
                                        href='#'
                                        className='block px-4 py-2 text-gray-700 hover:bg-gray-100'
                                    >
                                        Link 2
                                    </a>
                                    <a
                                        href='#'
                                        className='block px-4 py-2 text-gray-700 hover:bg-gray-100'
                                    >
                                        Link 3
                                    </a>
                                </div>
                            </div>

                            <button
                                className='p-2 hover:bg-gray-100 rounded-lg transition-colors'
                                onClick={toggleSearchBarHandler}
                            >
                                <Search size={22} className='text-gray-700' />
                            </button>
                            <input
                                id='search'
                                name='search'
                                type='text'
                                className={`sm:w-[350px] border border-gray-200 rounded-sm pl-3 p-1.5 outline-0 text-gray-500 ml-2 transition-all duration-500 ease-in-out ${
                                    toggleSearch
                                        ? 'opacity-100 translate-x-0 pointer-events-auto'
                                        : 'opacity-0 -translate-x-full pointer-events-none'
                                }`}
                                placeholder='Search Courses'
                            />
                        </div>
                    </div>

                    {/* Right Section - Cart, Login, Join */}
                    <div className='flex items-center space-x-6'>
                        <NavLink className='text-gray-700 font-medium hover:text-purple-600 transition-colors'>
                            My courses
                        </NavLink>

                        <div className="group relative before:content-[''] before:absolute before:inset-x-0 before:top-full before:h-1 before:bg-transparent">
                            <button className='relative p-2 hover:bg-gray-100 rounded-lg transition-colors'>
                                <ShoppingCart size={22} className='text-gray-700' />
                                <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center'>
                                    0
                                </span>
                            </button>
                            <Dropdown navlink='/checkout' linkText='Checkout' />
                        </div>

                        <div className="group relative before:content-[''] before:absolute before:inset-x-0 before:top-full before:h-1 before:bg-transparent">
                            <button className='relative p-2 hover:bg-gray-100 rounded-lg transition-colors'>
                                <Heart size={22} className='text-gray-700' />
                                <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center'>
                                    0
                                </span>
                            </button>
                            <Dropdown navlink='/checkout' linkText='Go to wishlist' />
                        </div>
                        <div className="group relative before:content-[''] before:absolute before:inset-x-0 before:top-full before:h-1 before:bg-transparent">
                            <button className='relative p-2 hover:bg-gray-100 rounded-lg transition-colors'>
                                <Bell size={22} className='text-gray-700' />
                                <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center'>
                                    0
                                </span>
                            </button>
                            <Dropdown navlink='/checkout' linkText='Mark all as read' />
                        </div>
                        <div className="group relative before:content-[''] before:absolute before:inset-x-0 before:top-full before:h-1 before:bg-transparent">
                            <button className='relative p-2 hover:bg-gray-100 rounded-lg transition-colors'>
                                <User size={22} className='text-gray-700' />
                            </button>
                            <Dropdown navlink='/checkout' linkText='User' />
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}
