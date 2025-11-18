import React, { Suspense, use } from 'react';
import { AuthContext } from '../../auth/context/AuthContext';
import CreatedCourseList from './CreatedCourseList';
import { courseCreatedByPromise } from '../../../apis/CourseApi';

const MyCreatedCourse = () => {

    const {user} = use(AuthContext)


    return (
        <div>
            <Suspense>
                <CreatedCourseList courseCreatedByPromise={courseCreatedByPromise(user.email)} ></CreatedCourseList>
            </Suspense>
        </div>
    );
};

export default MyCreatedCourse;