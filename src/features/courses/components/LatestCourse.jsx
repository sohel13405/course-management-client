import React, { useState } from 'react';
import CourseCard from '../pages/CourseCard';
import { motion } from "framer-motion";

const LatestCourse = ({data}) => {
    // console.log(data)
    
    const [showAll, setShowAll] = useState(false)

    const displayedCourses = showAll ? data : data.slice(0, 6);


    return (
        <div className='bg-gradient-to-br from-[#0a0a0ae4] to-[#284a4a]'>

            <div className='flex flex-col items-center justify-center pt-9 lg:pt-16 pb-10 space-y-2 lg:space-y-5'>
            <h1 className='text-white text-2xl lg:text-6xl font-bold '>
            Explore Our <motion.span
            animate={{
                color: ['#1A961D', '#F2DF2E', '#7ED4D9','#3E63A3','#3E63A3','#DE2689','#F25252'],
                transition: {duration: 5, repeat: Infinity}
            }}
            
            >Newest</motion.span> Courses
            </h1>
            <p className='w-fit p-5 lg:w-2/4 text-lg text-center text-[#b7b7b7]'>Stay updated with the latest skills! These freshly added courses are crafted to help you grow in your career and passion. Whether you're learning coding, design, or marketing — start your journey with our latest course collection.</p>
            </div>

            <div className='lg:w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9 p-4 lg:p-16 '>


                
                {
                    displayedCourses.map(singleData => <CourseCard key={singleData._id} singleData={singleData}></CourseCard>)
                }
            </div>


            {data.length > 6 && (
        <div className="mt-5 pb-10 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)} 
            className="btn w-48 text-xl rounded-3xl bg-[#c8c83c] hover:bg-[#11b2a2] hover:text-white text-black border-none px-8"
          >
            {showAll ? 'Show Less' : 'Show All'}
          </button>
        </div>
      )}
            
        </div>
    );
};

export default LatestCourse;



