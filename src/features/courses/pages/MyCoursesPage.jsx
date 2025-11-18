import React, { Suspense, use } from 'react';
import CoursesList from './CoursesList';
import { AuthContext } from '../../auth/context/AuthContext';


const myCoursesPromise = email =>{
    return fetch(`https://course-management-server-fawn.vercel.app/usersApplicants?email=${email}`,{
        credentials:'include',
        // headers: {
        //     authorization: `Bearer ${localStorage.getItem("token")}`,
        //   }
    }).then(res => res.json())
}


const MyCoursesPage = () => {


const {user} = use(AuthContext)

if (!user?.email) return <p>Loading user...</p>;



    return (

        <div>
            <Suspense fallback={'loading your courses'}>
                <CoursesList myCoursesPromise={myCoursesPromise(user.email)}></CoursesList>
            </Suspense>
        </div>
    );
};

export default MyCoursesPage;