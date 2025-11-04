function Banner() {
    return (
        <section class='py-16 px-4'>
            <div class='max-w-7xl mx-auto'>
                <div class='grid lg:grid-cols-2 gap-12 items-center mb-16'>
                    <div>
                        <h1 class='text-5xl lg:text-6xl font-bold text-gray-900 mb-6'>
                            Start learning from
                            <br />
                            best{' '}
                            <span class='text-purple-600 relative inline-block'>
                                platform
                                <svg
                                    class='absolute -bottom-2 left-0 w-full'
                                    viewBox='0 0 200 20'
                                    xmlns='http://www.w3.org/2000/svg'
                                >
                                    <path
                                        d='M0 15 Q50 5, 100 12 T200 10'
                                        stroke='#A855F7'
                                        stroke-width='3'
                                        fill='none'
                                        stroke-linecap='round'
                                    />
                                </svg>
                            </span>
                        </h1>

                        <p class='text-gray-600 text-lg mb-8'>
                            Study any topic, anytime. explore thousands of courses for the lowest
                            price ever!
                        </p>

                        <div class='flex gap-2 max-w-xl'>
                            <input
                                type='text'
                                placeholder='What do you want to learn'
                                class='flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent'
                            />
                            <button class='bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2'>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    width='20'
                                    height='20'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    stroke='currentColor'
                                    stroke-width='2'
                                    stroke-linecap='round'
                                    stroke-linejoin='round'
                                >
                                    <circle cx='11' cy='11' r='8'></circle>
                                    <path d='m21 21-4.35-4.35'></path>
                                </svg>
                                Search
                            </button>
                        </div>
                    </div>

                    <div class='relative'>
                        <img
                            src='https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop'
                            alt='Student learning'
                            class='rounded-full w-full max-w-md mx-auto'
                        />

                        <div class='absolute top-10 left-0 bg-white rounded-lg shadow-lg p-3 text-sm'>
                            <div class='text-purple-600 font-semibold'>Congratulations!</div>
                            <div class='text-gray-600 text-xs'>Your admission completed</div>
                        </div>

                        <div class='absolute top-20 right-0 bg-white rounded-lg shadow-lg p-3 text-sm'>
                            <div class='font-semibold'>175k</div>
                            <div class='text-gray-600 text-xs'>Fortunate Learner</div>
                        </div>

                        <div class='absolute bottom-20 left-10 bg-white rounded-lg shadow-lg p-3'>
                            <div class='flex gap-2'>
                                <div class='w-8 h-8 bg-red-100 rounded'></div>
                                <div class='w-8 h-8 bg-blue-100 rounded'></div>
                                <div class='w-8 h-8 bg-yellow-100 rounded'></div>
                                <div class='w-8 h-8 bg-purple-100 rounded'></div>
                            </div>
                            <div class='text-xs text-gray-600 mt-1'>Learning Chart</div>
                        </div>

                        <div class='absolute top-1/4 right-1/4 text-yellow-400 text-2xl'>★</div>
                        <div class='absolute bottom-1/3 right-1/4 text-yellow-400 text-xl'>★</div>
                        <div class='absolute top-1/3 left-1/4 text-blue-400 text-xl'>★</div>
                    </div>
                </div>

                <div class='grid grid-cols-2 md:grid-cols-4 gap-8 mb-16'>
                    <div class='flex items-center gap-4'>
                        <div class='text-5xl font-bold text-gray-900'>3+</div>
                        <div>
                            <div class='text-gray-900 font-medium'>Happy</div>
                            <div class='text-gray-600'>Students</div>
                        </div>
                    </div>

                    <div class='flex items-center gap-4'>
                        <svg
                            class='w-12 h-12 text-gray-300'
                            viewBox='0 0 24 24'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'
                        >
                            <rect
                                x='4'
                                y='4'
                                width='4'
                                height='16'
                                fill='currentColor'
                                opacity='0.3'
                            />
                            <rect
                                x='10'
                                y='8'
                                width='4'
                                height='12'
                                fill='currentColor'
                                opacity='0.5'
                            />
                            <rect
                                x='16'
                                y='6'
                                width='4'
                                height='14'
                                fill='currentColor'
                                opacity='0.7'
                            />
                        </svg>
                    </div>

                    <div class='flex items-center gap-4'>
                        <div class='text-5xl font-bold text-gray-900'>2+</div>
                        <div>
                            <div class='text-gray-900 font-medium'>Experienced</div>
                            <div class='text-gray-600'>Instructors</div>
                        </div>
                    </div>
                </div>

                <div class='grid md:grid-cols-3 gap-6'>
                    <div class='bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow'>
                        <div class='flex items-start gap-4'>
                            <div class='w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0'>
                                <span class='text-2xl'>🎓</span>
                            </div>
                            <div>
                                <h3 class='font-semibold text-gray-900 mb-1'>9 Online courses</h3>
                                <p class='text-gray-600 text-sm'>
                                    Explore a variety of fresh topics
                                </p>
                            </div>
                        </div>
                    </div>

                    <div class='bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow'>
                        <div class='flex items-start gap-4'>
                            <div class='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0'>
                                <span class='text-2xl'>🎯</span>
                            </div>
                            <div>
                                <h3 class='font-semibold text-gray-900 mb-1'>Expert instruction</h3>
                                <p class='text-gray-600 text-sm'>Find the right course for you</p>
                            </div>
                        </div>
                    </div>

                    <div class='bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow'>
                        <div class='flex items-start gap-4'>
                            <div class='w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0'>
                                <span class='text-2xl'>🎫</span>
                            </div>
                            <div>
                                <h3 class='font-semibold text-gray-900 mb-1'>Smart solution</h3>
                                <p class='text-gray-600 text-sm'>Learn on your schedule</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Banner
