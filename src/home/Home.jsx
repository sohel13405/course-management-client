import React, { Suspense } from 'react';
import Slide from './Slide';
import { useLoaderData } from 'react-router';
import LatestCourse from '../features/courses/components/LatestCourse';
import PopularCourses from '../features/courses/PopularCourses';
import LatestCourseNews from '../features/LatestCourseNews';
import Hero from '../features/Hero';










const Home = () => {
    const data = useLoaderData()
    // console.log(data)
   

    
    


    return (
        <div>
            <Slide></Slide>
            <Suspense fallback={'loading courses'}>
            <LatestCourse data={data}></LatestCourse>
            </Suspense>

            <PopularCourses></PopularCourses>
            <LatestCourseNews></LatestCourseNews>
            <Hero></Hero>
            
            
            
            
        </div>
    );
};

export default Home;