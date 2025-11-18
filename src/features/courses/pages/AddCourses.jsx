import React, {  use, useState } from "react";
import { motion } from "framer-motion";
import {BookOpen,Image,Clock,Type,Send,MapPin,User,List,Layers,Users,Star,} from "lucide-react";
import Swal from "sweetalert2";
import { AuthContext } from "../../auth/context/AuthContext";
import { useNavigate } from "react-router";


const AddCourses = () => {
  const { user } = use(AuthContext);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate()

  const handleAddCourse = async (e) => {
    e.preventDefault();
    setLoading(true);


    const form = e.target;
    const newCourse = {
      title: form.title.value,
      shortDescription: form.shortDescription.value,
      image: form.image.value,
      duration: form.duration.value,
      instructor: form.instructor.value,
      location: form.location.value,
      category: form.category.value,
      level: form.level.value,
      studentsEnrolled: parseInt(form.studentsEnrolled.value),
      rating: parseFloat(form.rating.value),
      creatorEmail: user?.email,
      creatorName: user?.displayName,
      createdAt: new Date().toISOString(),
    };

    // console.log(newCourse);

    try {
      const res = await fetch("https://course-management-server-fawn.vercel.app/course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCourse),
      });
      const data = await res.json();

      if (data.insertedId) {
        Swal.fire({
          icon: "success",
          title: "🎉 Course Added!",
          text: "Your course has been added successfully.",
          background: "#f9fafb",
          confirmButtonColor: "#11b2a2",
        });
        form.reset();

        navigate('/myCreatedCourse')


      } else {
        Swal.fire("Oops!", "Something went wrong 😢", "error");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Server not responding!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0ae4] to-[#458283] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-[#c1bfbf31] backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-10">
        <h2 className="text-4xl font-bold text-center text-[#11b2a2] mb-8">
          🌟 Add a New Course
        </h2>

        {!user ? (
          <p className="text-center text-red-600 font-semibold text-lg">
            Please log in to add a course.
          </p>
        ) : (
          <form onSubmit={handleAddCourse} className="space-y-6">
            {/* === Row 1 === */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Title */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Course Title
                </label>
                <div className="relative">
                  <Type className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="text"
                    name="title"
                    required
                    placeholder="Enter course title"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>

              {/* Instructor */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Instructor
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="text"
                    name="instructor"
                    required
                    placeholder="Instructor name"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Short Description */}
            <div>
              <label className="block text-gray-200 font-semibold mb-2">
                Short Description
              </label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-3 text-[#11b2a2]" />
                <textarea
                  name="shortDescription"
                  rows="3"
                  required
                  placeholder="Write a short summary about the course"
                  className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none resize-none"
                />
              </div>
            </div>

            {/* === Row 2 === */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Image URL */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Image URL
                </label>
                <div className="relative">
                  <Image className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="url"
                    name="image"
                    required
                    placeholder="https://example.com/image.jpg"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Duration
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="text"
                    name="duration"
                    required
                    placeholder="e.g. 6 weeks"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* === Row 3 === */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Location */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="e.g. Dhaka, Bangladesh"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Category
                </label>
                <div className="relative">
                  <List className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="text"
                    name="category"
                    required
                    placeholder="e.g. Web Development"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>

              {/* Level */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Level
                </label>
                <div className="relative">
                  <Layers className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="text"
                    name="level"
                    required
                    placeholder="Beginner / Intermediate / Advanced"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* === Row 4 === */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Students Enrolled */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Students Enrolled
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="number"
                    name="studentsEnrolled"
                    required
                    placeholder="e.g. 120"
                    min="0"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-gray-200 font-semibold mb-2">
                  Rating
                </label>
                <div className="relative">
                  <Star className="absolute left-3 top-3 text-[#11b2a2]" />
                  <input
                    type="number"
                    name="rating"
                    step="0.1"
                    min="0"
                    max="5"
                    placeholder="e.g. 4.5"
                    className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#11b2a2] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#0f766e] to-[#11b2a2] text-white py-3 font-semibold shadow-md hover:shadow-xl transition-all"
            >
              <Send className="inline mr-2 mb-1" size={18} />
              {loading ? "Adding Course..." : "Publish Course"}
            </motion.button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AddCourses;
