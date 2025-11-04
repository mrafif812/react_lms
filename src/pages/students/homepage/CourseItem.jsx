import {Heart, Clock} from 'lucide-react'

export function CourseItem({course}) {
    return (
        <div
            key={course.id}
            className='min-w-[calc(25%-1.125rem)] bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow'
        >
            {/* Course Image */}
            <div className='relative'>
                <img src={course.image} alt={course.title} className='w-full h-48 object-cover' />

                {/* Wishlist Button */}
                <button className='absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors'>
                    <Heart className='w-5 h-5 text-gray-400' />
                </button>

                {/* Level Badge */}
                <div className='absolute bottom-3 right-3 bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-medium'>
                    {course.level}
                </div>
            </div>

            {/* Course Details */}
            <div className='p-5'>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>{course.title}</h3>

                {/* Rating */}
                <div className='flex items-center gap-2 mb-2'>
                    <div className='flex items-center gap-1'>
                        {[...Array(5)].map((_, i) => (
                            <svg
                                key={i}
                                className='w-4 h-4 text-gray-300'
                                fill='currentColor'
                                viewBox='0 0 20 20'
                            >
                                <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                            </svg>
                        ))}
                    </div>
                    <span className='text-sm text-gray-600'>({course.reviews} Reviews)</span>
                </div>

                {/* Description */}
                <p className='text-gray-600 text-sm mb-4'>{course.description}</p>

                {/* Footer */}
                <div className='flex items-center justify-between pt-4 border-t border-gray-200'>
                    <div className='text-2xl font-bold text-gray-900'>${course.price}</div>

                    <div className='flex items-center gap-4'>
                        <div className='flex items-center gap-1 text-gray-500 text-sm'>
                            <Clock className='w-4 h-4' />
                            <span>{course.hours} Hours</span>
                        </div>

                        <button className='bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors'>
                            Compare
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
