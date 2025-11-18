import { Edit, Trash2 } from "lucide-react";
import React, { use, useState } from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";

const CreatedCourseList = ({ courseCreatedByPromise }) => {
  const removeCourse = use(courseCreatedByPromise);

  const [deleteCourses, setDeleteCourses] = useState(removeCourse || [])


  const handleDelete = (_id) => {
    // console.log(_id)

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {

      if (result.isConfirmed) {

        // start deleting the course
        fetch(`https://course-management-server-fawn.vercel.app/course/${_id}`, {
          method: 'DELETE'
        })
          .then(res => res.json())
          .then(data => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your course has been deleted.",
                icon: "success"
              });

              //   remove the course from the state
              const remainingCourse = deleteCourses.filter((c) => c._id !== _id)
              setDeleteCourses(remainingCourse);

            }
          })

      }
    });

  }

  return (
    <div className="overflow-x-auto bg-white shadow-xl rounded-2xl border border-gray-200 min-h-screen">
      <table className="min-w-full text-left border-collapse">
        <thead className="bg-[#11b2a2]/10 text-[#11b2a2] uppercase text-sm font-semibold">
          <tr>
            <th className="px-6 py-4 border-b">Image</th>
            <th className="px-6 py-4 border-b">Title</th>
            <th className="px-6 py-4 border-b">Short Description</th>
            <th className="px-6 py-4 border-b">Actions</th>
          </tr>
        </thead>

        <tbody>
          {/* If still loading */}
          {!deleteCourses ? (
            <tr>
              <td colSpan="4" className="py-10 text-center text-gray-500">
                Loading your created courses...
              </td>
            </tr>
          ) : deleteCourses.length === 0 ? (
            // If no data found
            <tr>
              <td colSpan="4" className="py-16 text-center">
                <div className="flex flex-col items-center justify-center text-gray-500">

                  <img
                    src="https://cdn-icons-png.flaticon.com/512/4076/4076503.png"
                    className="w-20 mb-4 opacity-70"
                  />

                  <h2 className="text-xl font-semibold text-gray-600">
                    No Courses Created Yet
                  </h2>

                  <p className="text-gray-500 mt-2 max-w-sm">
                    You haven’t created any courses yet.
                    Start sharing your knowledge with your first course!
                  </p>

                  <Link
                    to='/addCourses'
                    className="mt-5 bg-[#11b2a2] text-white px-5 py-2 rounded-lg hover:bg-[#0f766e] transition"
                  >
                    ➕ Create New Course
                  </Link>
                </div>
              </td>
            </tr>
          ) : (
            // Show table rows
            deleteCourses.map((course, index) => (
              <tr
                key={course._id}
                className={`hover:bg-gray-50 transition ${index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                  }`}
              >
                <td className="px-6 py-4">
                  <img
                    src={course.image || "https://via.placeholder.com/80x60"}
                    alt={course.title}
                    className="w-16 h-16 object-cover rounded-md border border-gray-200"
                  />
                </td>

                <td className="px-6 py-4 font-semibold text-gray-800">
                  {course.title}
                </td>

                <td className="px-6 py-4 text-gray-600 max-w-xs truncate">
                  {course.shortDescription}
                </td>

                <td className="px-6 py-4 flex gap-3">
                  <Link to={`/editCoursePage/${course._id}`}>
                    <button className="flex items-center gap-1 bg-[#11b2a2] text-white px-3 py-1.5 rounded-lg hover:bg-[#0f766e] transition text-sm">
                      <Edit size={16} />
                      Edit
                    </button>
                  </Link>

                  <button
                    onClick={() => handleDelete(course._id)}
                    className="flex items-center gap-1 bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 transition text-sm"
                  >
                    <Trash2 size={16} />
                    Delete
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

export default CreatedCourseList;
