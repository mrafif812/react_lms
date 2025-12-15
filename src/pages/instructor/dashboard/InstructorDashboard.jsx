import { Award, BookOpen, DollarSign, LibraryBig, PlayCircle, Users } from "lucide-react";

export function InstructorDashboard() {
    return (
        <section className='p-4 mx-4 lg:mx-0'>
            <div className="border-b-2 border-secondary pb-5">
                <h1 className='text-xl font-bold text-primary'>Dashboard</h1>
            </div>
            <div className="flex flex-col md:flex-row md:flex-wrap gap-5 mt-5">
                <div className="flex flex-col items-center justify-center bg-background px-[15px] py-[25px] rounded-xl w-full md:w-[32%] shadow-md border border-secondary">
                    <div className="p-10 bg-secondary rounded-full mb-4">
                        <BookOpen size={30} className="text-primary"/>
                    </div>
                    <span className="text-[35px] font-bold text-primary mb-2">
                        30
                    </span>
                    <span className="text-sm text-primary font-bold">
                        Enrolled Courses
                    </span>
                </div>
                
                <div className="flex flex-col items-center justify-center bg-background px-[15px] py-[25px] rounded-xl w-full md:w-[32%] shadow-md border border-secondary">
                    <div className="p-10 bg-secondary rounded-full mb-4">
                        <PlayCircle size={30} className="text-primary"/>
                    </div>
                    <span className="text-[35px] font-bold text-primary mb-2">
                        30
                    </span>
                    <span className="text-sm text-primary font-bold">
                        Active Courses
                    </span>
                </div>
                
                <div className="flex flex-col items-center justify-center bg-background px-[15px] py-[25px] rounded-xl w-full md:w-[32%] shadow-md border border-secondary">
                    <div className="p-10 bg-secondary rounded-full mb-4">
                        <Award size={30} className="text-primary"/>
                    </div>
                    <span className="text-[35px] font-bold text-primary mb-2">
                        30
                    </span>
                    <span className="text-sm text-primary font-bold">
                        Completed Courses
                    </span>
                </div>
                
                <div className="flex flex-col items-center justify-center bg-background px-[15px] py-[25px] rounded-xl w-full md:w-[32%] shadow-md border border-secondary">
                    <div className="p-10 bg-secondary rounded-full mb-4">
                        <Users size={30} className="text-primary"/>
                    </div>
                    <span className="text-[35px] font-bold text-primary mb-2">
                        30
                    </span>
                    <span className="text-sm text-primary font-bold">
                        Total Students
                    </span>
                </div>
                
                <div className="flex flex-col items-center justify-center bg-background px-[15px] py-[25px] rounded-xl w-full md:w-[32%] shadow-md border border-secondary">
                    <div className="p-10 bg-secondary rounded-full mb-4">
                        <LibraryBig size={30} className="text-primary"/>
                    </div>
                    <span className="text-[35px] font-bold text-primary mb-2">
                        30
                    </span>
                    <span className="text-sm text-primary font-bold">
                        Total Courses
                    </span>
                </div>
                
                <div className="flex flex-col items-center justify-center bg-background px-[15px] py-[25px] rounded-xl w-full md:w-[32%] shadow-md border border-secondary">
                    <div className="p-10 bg-secondary rounded-full mb-4">
                        <DollarSign size={30} className="text-primary"/>
                    </div>
                    <span className="text-[35px] font-bold text-primary mb-2">
                        30
                    </span>
                    <span className="text-sm text-primary font-bold">
                        Total Earnings
                    </span>
                </div>
                
            </div>
        </section>
    )
}
