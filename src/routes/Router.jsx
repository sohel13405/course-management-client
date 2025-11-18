import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../home/Home";
import AddCourses from "../features/courses/pages/AddCourses";
import About from "../features/about/About";
import Contact from "../features/contact/Contact";
import AuthLayout from "../features/auth/hooks/AuthLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import CourseDetails from "../features/courses/pages/CourseDetails";
import PrivateRoute from "./privateRoute/PrivateRoute";
import MyCoursesPage from "../features/courses/pages/MyCoursesPage";
import MyCreatedCourse from "../features/courses/pages/MyCreatedCourse";
import EditCoursePage from "../features/courses/pages/EditCoursePage";
import Error from "../components/Error";
import Loader from "../components/Loader";




const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout></MainLayout>,
      errorElement:<Error></Error>,
      children: [
        {
            index: true,
            loader: () => fetch('https://course-management-server-fawn.vercel.app/course'),
            element: <Home></Home>,
            hydrateFallbackElement: <Loader></Loader>
            
        },
        {
            path: '/myEnrolledCourses',
            element: <PrivateRoute>
                <MyCoursesPage></MyCoursesPage>
            </PrivateRoute>
        },
        {
            path: '/courses/:id',
            loader: ({params}) => fetch(`https://course-management-server-fawn.vercel.app/course/${params.id}`),
            element: 
                <CourseDetails></CourseDetails>,
                hydrateFallbackElement: <Loader></Loader>
           
        },
        {
            path: '/addCourses',
            element: <PrivateRoute>
                <AddCourses></AddCourses>
            </PrivateRoute>
        },
        {
            path: '/myCreatedCourse',
            loader: ({params})=> fetch(`https://course-management-server-fawn.vercel.app/course/${params.id}`),
            element: <PrivateRoute>
                <MyCreatedCourse></MyCreatedCourse>
            </PrivateRoute>,
            hydrateFallbackElement: <Loader></Loader>
        },
        {
            path: '/editCoursePage/:id',
            loader: ({params})=> fetch(`https://course-management-server-fawn.vercel.app/course/${params.id}`),
            element: <PrivateRoute>
                <EditCoursePage></EditCoursePage>
            </PrivateRoute>,
            hydrateFallbackElement: <Loader></Loader>
        },
        {
            path: '/about',
            element: <About></About>
        },
        {
            path: '/contact',
            element: <Contact></Contact>
        },
       
      ]
    },
    {
        path: '/auth',
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: '/auth/login',
                element: <LoginPage></LoginPage>
            },
            {
                path: '/auth/register',
                element: <RegisterPage></RegisterPage>
            }
        ]
    },
  


  ]);

  export default router;