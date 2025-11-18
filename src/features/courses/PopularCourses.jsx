import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Popular from "./Popular";




const PopularCourses = () => {
<PopularCourses popular ={Popular}></PopularCourses>
   

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2400,
    pauseOnHover: true,
    adaptiveHeight: true,
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-snug">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#11b2a2] to-[#0f766e]">
              Popular Courses
            </span>{" "}
            You Can't Miss!
          </h2>

          <p className="mt-4 text-gray-600 dark:text-gray-300 text-base sm:text-lg max-w-md mx-auto lg:mx-0">
            The most enrolled, highly rated, and trending courses—boost your skills with high-quality learning.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-6 py-3 rounded-xl bg-[#11b2a2] text-white shadow-lg hover:bg-[#0f766e] transition">
              Browse All Courses
            </button>

            <button className="px-6 py-3 rounded-xl bg-white dark:bg-gray-700 border text-gray-800 dark:text-gray-200 shadow hover:bg-gray-100 dark:hover:bg-gray-600 transition">
              How It Works
            </button>
          </div>
        </motion.div>

        {/* RIGHT SLIDER */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          <Slider {...settings}>
            {Popular.map((course) => (
              <div key={course._id} className="px-2 sm:px-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 p-5 sm:p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
                >
                  {/* IMAGE */}
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-48 sm:h-56 md:h-60 object-cover rounded-xl"
                  />

                  {/* TITLE */}
                  <h3 className="mt-4 text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
                    {course.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                    {course.shortDescription.slice(0, 90)}...
                  </p>

                  {/* ENROLL */}
                  <div className="mt-4 flex items-center gap-2 text-[#11b2a2] font-medium">
                    <Star size={18} />
                    <span>{course.enrolledCount} Enrolled</span>
                  </div>

                  {/* BUTTON */}
                  <button className="mt-5 w-full py-2.5 sm:py-3 rounded-xl bg-[#11b2a2] text-white hover:bg-[#0f766e] transition shadow">
                    View Course Details
                  </button>
                </motion.div>
              </div>
            ))}
          </Slider>
        </motion.div>

      </div>
    </section>
  );
};

export default PopularCourses;
