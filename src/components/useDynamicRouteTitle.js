import { useEffect } from "react";
import { useLocation } from "react-router";


export default function useDynamicRouteTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Exact route titles
    const titles = {
      "/": "Home | Course Management",
      "/about": "About | Course Management",
      "/contact": "Contact | Course Management",
      "/myEnrolledCourses": "My Enrolled Courses | Course Management",
      "/myCreatedCourse": "My Created Courses | Course Management",
      "/addCourses": "Add Courses | Course Management",
    };

    let title = titles[pathname]; // check exact match first

    // Dynamic route: /editCoursePage/:id
    if (!title && pathname.startsWith("/editCoursePage/")) {
      const id = pathname.split("/")[2]; // get the id
      title = `Edit Course ${id} | Course Management`;
    }

    // Fallback for unknown routes
    if (!title) title = "404 | Course Management";

    document.title = title;
  }, [pathname]);
}
