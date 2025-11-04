import {ArrowRight} from 'lucide-react'

export default function Footer() {
    return (
        <footer className='bg-gray-900 text-gray-300 py-16 px-4'>
            <div className='max-w-7xl mx-auto'>
                {/* Top Section */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16'>
                    {/* Brand Section */}
                    <div>
                        <div className='flex items-center space-x-2 mb-6'>
                            <div className='w-8 h-8 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center'>
                                <span className='text-white font-bold text-xl'>A</span>
                            </div>
                            <span className='text-2xl font-semibold text-white'>academy</span>
                        </div>
                        <p className='text-gray-400 leading-relaxed'>
                            Study any topic, anytime. explore thousands of courses for the lowest
                            price ever!
                        </p>
                    </div>

                    {/* Top Categories */}
                    <div>
                        <h3 className='text-white text-lg font-semibold mb-6'>Top categories</h3>
                        <ul className='space-y-3'>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Laravel
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Javascript
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Cloud
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Database
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Software
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <h3 className='text-white text-lg font-semibold mb-6'>Useful links</h3>
                        <ul className='space-y-3'>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Become an instructor
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Blog
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    All courses
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Sign up
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div>
                        <h3 className='text-white text-lg font-semibold mb-6'>Help</h3>
                        <ul className='space-y-3'>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Contact us
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    About us
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Privacy policy
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Terms and condition
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Faq
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-gray-400 hover:text-white transition-colors'
                                >
                                    Refund policy
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className='border-t border-gray-800 pt-12'>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-center'>
                        {/* Newsletter Form */}
                        <div>
                            <h3 className='text-white text-xl font-semibold mb-6'>
                                Subscribe to our newsletter
                            </h3>
                            <div className='flex gap-2 max-w-md'>
                                <input
                                    type='email'
                                    placeholder='Enter your email address'
                                    className='flex-1 px-4 py-3 bg-transparent border-b-2 border-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:border-purple-600 transition-colors'
                                />
                                <button className='w-12 h-12 bg-purple-600 rounded flex items-center justify-center hover:bg-purple-700 transition-colors'>
                                    <ArrowRight className='w-5 h-5 text-white' />
                                </button>
                            </div>
                        </div>

                        {/* Copyright */}
                        <div className='lg:text-right'>
                            <p className='text-gray-400'>Creativeitem</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
