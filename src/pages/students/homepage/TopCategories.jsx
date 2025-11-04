export function TopCategories() {
    return (
        <section class='py-16 px-4'>
            <div class='max-w-7xl mx-auto'>
                <div class='text-center mb-12'>
                    <h2 class='text-4xl font-bold text-gray-900 mb-3'>Top categories</h2>
                    <p class='text-gray-600'>
                        These are the most popular courses among listen courses learners worldwide
                    </p>
                </div>

                <div class='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto'>
                    <div class='bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow cursor-pointer group'>
                        <div class='flex flex-col items-center text-center'>
                            <div class='w-16 h-16 mb-4 flex items-center justify-center'>
                                <svg
                                    class='w-16 h-16 text-purple-600 group-hover:scale-110 transition-transform'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    stroke='currentColor'
                                    stroke-width='1.5'
                                >
                                    <path
                                        d='M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                    />
                                </svg>
                            </div>
                            <h3 class='text-xl font-semibold text-gray-900 mb-1'>Laravel</h3>
                            <p class='text-gray-600 text-sm'>5 Courses</p>
                        </div>
                    </div>

                    <div class='bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow cursor-pointer group'>
                        <div class='flex flex-col items-center text-center'>
                            <div class='w-16 h-16 mb-4 flex items-center justify-center'>
                                <svg
                                    class='w-16 h-16 text-yellow-600 group-hover:scale-110 transition-transform'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    stroke='currentColor'
                                    stroke-width='1.5'
                                >
                                    <rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
                                    <path d='M9 17V7l8 5-8 5z' fill='currentColor' stroke='none' />
                                </svg>
                            </div>
                            <h3 class='text-xl font-semibold text-gray-900 mb-1'>Javascript</h3>
                            <p class='text-gray-600 text-sm'>1 Courses</p>
                        </div>
                    </div>

                    <div class='bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow cursor-pointer group'>
                        <div class='flex flex-col items-center text-center'>
                            <div class='w-16 h-16 mb-4 flex items-center justify-center'>
                                <svg
                                    class='w-16 h-16 text-blue-600 group-hover:scale-110 transition-transform'
                                    viewBox='0 0 24 24'
                                    fill='currentColor'
                                >
                                    <path d='M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z' />
                                </svg>
                            </div>
                            <h3 class='text-xl font-semibold text-gray-900 mb-1'>Cloud</h3>
                            <p class='text-gray-600 text-sm'>1 Courses</p>
                        </div>
                    </div>

                    <div class='bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow cursor-pointer group'>
                        <div class='flex flex-col items-center text-center'>
                            <div class='w-16 h-16 mb-4 flex items-center justify-center'>
                                <svg
                                    class='w-16 h-16 text-green-600 group-hover:scale-110 transition-transform'
                                    viewBox='0 0 24 24'
                                    fill='currentColor'
                                >
                                    <path d='M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4z' />
                                    <path d='M4 9v2.5C4 13.71 7.58 15.5 12 15.5s8-1.79 8-4V9c0 2.21-3.58 4-8 4s-8-1.79-8-4z' />
                                    <path d='M4 14v2.5C4 18.71 7.58 20.5 12 20.5s8-1.79 8-4V14c0 2.21-3.58 4-8 4s-8-1.79-8-4z' />
                                </svg>
                            </div>
                            <h3 class='text-xl font-semibold text-gray-900 mb-1'>Database</h3>
                            <p class='text-gray-600 text-sm'>1 Courses</p>
                        </div>
                    </div>
                </div>

                <div class='mt-6 flex justify-center'>
                    <div class='bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow cursor-pointer group w-full max-w-xs'>
                        <div class='flex flex-col items-center text-center'>
                            <div class='w-16 h-16 mb-4 flex items-center justify-center'>
                                <svg
                                    class='w-16 h-16 text-gray-700 group-hover:scale-110 transition-transform'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    stroke='currentColor'
                                    stroke-width='1.5'
                                >
                                    <path d='M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z' />
                                    <path d='M19 10v2a7 7 0 0 1-14 0v-2' />
                                    <line x1='12' y1='19' x2='12' y2='23' />
                                    <line x1='8' y1='23' x2='16' y2='23' />
                                </svg>
                            </div>
                            <h3 class='text-xl font-semibold text-gray-900 mb-1'>Software</h3>
                            <p class='text-gray-600 text-sm'>1 Courses</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
