import React, { Suspense, use } from 'react';
import CoursesList from './CoursesList';
import { AuthContext } from '../../auth/context/AuthContext';


const myCoursesPromise = email =>{
    return fetch(`http://localhost:3000/usersApplicants?email=${email}`,{
        credentials:'include'
    }).then(res => res.json())
}


const MyCoursesPage = () => {


const {user} = use(AuthContext)
    return (

        <div>
            <Suspense fallback={'loading your courses'}>
                <CoursesList myCoursesPromise={myCoursesPromise(user.email)}></CoursesList>
            </Suspense>
        </div>
    );
};

export default MyCoursesPage;