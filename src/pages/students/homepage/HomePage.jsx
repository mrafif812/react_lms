import Banner from './Banner'
import Courses from './Courses'
import {TopCategories} from './TopCategories'

function HomePage() {
    return (
        <>
            <Banner />
            <Courses />
            <TopCategories />
            <Courses />
        </>
    )
}

export default HomePage
