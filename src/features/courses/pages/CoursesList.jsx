import { Trash2 } from "lucide-react";
import React, { use, useState } from "react";
import Swal from "sweetalert2";

const CoursesList = ({ myCoursesPromise }) => {
  const appliedCourse = use(myCoursesPromise);
  const [enrolledCourses, setEnrolledCourses] = useState(appliedCourse || []);

  const handleRemoveEnrollment = async (courseId) => {
    //  SweetAlert confirmation
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will remove your enrollment from the course.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(
        `https://course-management-server-fawn.vercel.app/usersApplicants/${courseId}`,
        {
          method: "DELETE",
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await res.json();

      if (data.success) {
        Swal.fire({
          title: "Removed!",
          text: "Enrollment removed successfully ✅",
          icon: "success",
          timer: 1800,
          showConfirmButton: false,
        });

        setEnrolledCourses((prev) =>
          prev.filter((course) => course._id !== courseId)
        );
      } else {
        Swal.fire({
          title: "Error",
          text: data.message || "Something went wrong. Please try again.",
          icon: "error",
        });
      }
    } catch (error) {
      console.error("Error removing enrollment:", error);
      Swal.fire({
        title: "Error",
        text: "Failed to connect to the server.",
        icon: "error",
      });
    }
  };

  return (
    <div className="overflow-x-auto bg-white shadow-lg rounded-2xl border border-gray-200 p-6">
      <h2 className="text-4xl text-center mt-5 font-bold text-[#11b2a2] mb-7">
        My Enrolled Courses
      </h2>

      <table className="min-w-full border-collapse text-left">
        <thead className="bg-[#11b2a2]/10 text-[#11b2a2] uppercase text-sm font-semibold">
          <tr>
            <th className="px-6 py-3 border-b">Image</th>
            <th className="px-6 py-3 border-b">Title</th>
            <th className="px-6 py-3 border-b">Instructor</th>
            <th className="px-6 py-3 border-b">Description</th>
            <th className="px-6 py-3 border-b">Actions</th>
          </tr>
        </thead>

        <tbody>
          {enrolledCourses.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                className="text-center py-10 text-gray-500 font-medium"
              >
                You haven’t enrolled in any courses yet 😔
              </td>
            </tr>
          ) : (
            enrolledCourses.map((course, index) => (
              <tr
                key={course._id || index}
                className={`hover:bg-gray-50 transition ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                }`}
              >
                <td className="px-6 py-3 border-b">
                  <img
                    src={course.image || "https://via.placeholder.com/80x50"}
                    alt={course.title}
                    className="w-20 h-14 object-cover rounded-lg shadow-sm border"
                  />
                </td>
                <td className="px-6 py-3 border-b font-semibold text-gray-800">
                  {course.title || "Untitled"}
                </td>
                <td className="px-6 py-3 border-b text-gray-700">
                  {course.instructor || "Unknown"}
                </td>
                <td className="px-6 py-3 border-b text-gray-600 max-w-xs truncate">
                  {course.description || "No description"}
                </td>
                <td className="px-6 py-3 border-b">
                  <button
                    onClick={() => handleRemoveEnrollment(course._id)}
                    className="flex items-center gap-1 bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 transition text-sm"
                  >
                    <Trash2 size={16} />
                    Remove Enrollment
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CoursesList;
