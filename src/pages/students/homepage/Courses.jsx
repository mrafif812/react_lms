import {useState} from 'react'
import {ChevronLeft, ChevronRight} from 'lucide-react'
import {CourseItem} from './CourseItem'

export default function Courses() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const courses = [
        {
            id: 1,
            title: 'Vue',
            level: 'Beginner',
            rating: 0,
            reviews: 0,
            description: 'Vue noob to pro',
            price: 0,
            hours: 0,
            image: '/images/nodejs.webp',
        },
        {
            id: 2,
            title: 'React',
            level: 'Beginner',
            rating: 0,
            reviews: 0,
            description: 'Advanced React',
            price: 0,
            hours: 0,
            image: '/images/nodejs.webp',
        },
        {
            id: 3,
            title: 'Angular',
            level: 'Beginner',
            rating: 0,
            reviews: 0,
            description: 'Angular short description',
            price: 23,
            hours: 0,
            image: '/images/nodejs.webp',
        },
        {
            id: 4,
            title: 'Laravel',
            level: 'Intermediate',
            rating: 0,
            reviews: 0,
            description: 'Laravel Developer',
            price: 20,
            hours: 3,
            image: '/images/nodejs.webp',
        },
        {
            id: 4,
            title: 'Laravel',
            level: 'Intermediate',
            rating: 0,
            reviews: 0,
            description: 'Laravel Developer',
            price: 20,
            hours: 3,
            image: '/images/nodejs.webp',
        },
        {
            id: 4,
            title: 'Laravel',
            level: 'Intermediate',
            rating: 0,
            reviews: 0,
            description: 'Laravel Developer',
            price: 20,
            hours: 3,
            image: '/images/nodejs.webp',
        },
        {
            id: 4,
            title: 'Laravel',
            level: 'Intermediate',
            rating: 0,
            reviews: 0,
            description: 'Laravel Developer',
            price: 20,
            hours: 3,
            image: '/images/nodejs.webp',
        },
    ]

    const itemsPerView = 4
    const maxIndex = courses.length - itemsPerView

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(0, prev - 1))
    }

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
    }

    return (
        <section className='py-16 px-4 bg-gray-50'>
            <div className='max-w-7xl mx-auto'>
                {/* Header */}
                <div className='mb-8'>
                    <h2 className='text-4xl font-bold text-gray-900 mb-3'>Top courses</h2>
                    <p className='text-gray-600'>
                        These are the most popular courses among listen courses learners worldwide
                    </p>
                </div>

                {/* Slider Container */}
                <div className='relative'>
                    {/* Navigation Buttons */}
                    <button
                        onClick={handlePrev}
                        disabled={currentIndex === 0}
                        className='absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all'
                    >
                        <ChevronLeft className='w-6 h-6 text-gray-700' />
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={currentIndex >= maxIndex}
                        className='absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all'
                    >
                        <ChevronRight className='w-6 h-6 text-gray-700' />
                    </button>

                    {/* Cards Container */}
                    <div className='overflow-hidden pb-6'>
                        <div
                            className='flex gap-6 transition-transform duration-500 ease-in-out'
                            style={{
                                transform: `translateX(-${
                                    currentIndex * (100 / itemsPerView + 1.5)
                                }%)`,
                            }}
                        >
                            {courses.map((course) => (
                                <CourseItem course={course} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
