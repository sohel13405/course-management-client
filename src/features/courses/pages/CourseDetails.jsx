import React, { use, useEffect, useState } from 'react';
import { Link,  useLoaderData, useParams } from 'react-router';
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AuthContext } from '../../auth/context/AuthContext';
import axios from 'axios';
import Swal from 'sweetalert2';



const CourseDetails = () => {
    const course = useLoaderData()
    // console.log(course)
    const {id: courseId} = useParams()
    
    const {user, loading} = use (AuthContext)
    // console.log(courseId,user)

    

    const [isEnrolled, setIsEnrolled] = useState(false);
    

    useEffect(() => {
        if (user) {
          axios
            .get(`https://course-management-server-fawn.vercel.app/usersApplicants?email=${user.email}&courseId=${courseId}`)
            .then((res) => {
              if (res.data?.enrolled) {
                setIsEnrolled(true);
              }
            })
            
            .catch((err) => 
              console.log(err)
          );
        }
      }, [user, courseId]);


      const handleEnroll = async () => {
        if (!user) return;
        
    
        try {
          const application = {
            courseId,
            applicant: user.email,
          };
    
          const res = await axios.post("https://course-management-server-fawn.vercel.app/usersApplicants", application);

          
    
          if (res.data.insertedId || res.data.success) {
            setIsEnrolled(true);
            Swal.fire({
              position: "center",
              icon: "success",
              title: "You are successfully enrolled in this course",
              showConfirmButton: false,
              timer: 1800,
            });
            
            
          }
        } catch (error) {
          // console.log(error);
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "You are already enrolled or something went wrong!",
          });
        }
        
    };

 



    return (
        <div>
            <div className=" from-[#e6fffa] to-[#f9f9f9] min-h-screen py-16 px-5 md:px-10 lg:px-24 ">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
        className="max-w-6xl mx-auto bg-[#ffffff] backdrop-blur-md shadow-xl rounded-3xl overflow-hidden"
      >
        {/* Top Banner */}
        <div className="relative">
          <motion.img
            src={course.image}
            alt={course.title}
            className="w-full h-[400px] object-cover"
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-10 md:px-16">
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 2 }}
              className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg"
            >
              {course.title}
            </motion.h1>
            <p className="text-gray-200 mt-3 text-sm md:text-base max-w-2xl">
              {course.shortDescription || "Master new skills and level up your knowledge with this course."}
            </p>
          </div>
        </div>

        {/* Course Details Content */}
        <div className="p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Left Info Panel */}
            <div className="md:col-span-2">
              <h2 className="text-2xl font-semibold text-[#11b2a2] mb-4">
                About this course
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {course.description}
              </p>

              <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">
                  What you’ll learn:
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                  <li>Comprehensive lessons from expert instructor</li>
                  <li>Hands-on projects with real-world applications</li>
                  <li>Step-by-step guidance and practical examples</li>
                  <li>Full lifetime access with updates</li>
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-sm text-gray-600">
                <span>👨‍🏫 <strong>{course.instructor}</strong></span>
                <span>⭐ {course.rating}</span>
                <span>⏱ {course.duration}</span>
                <span>🎯 {course.level}</span>
                <span>📅 {new Date(course.createdAt).toLocaleDateString()}</span>
                <span>📍 {course.location || "Bangladesh"}</span>
              </div>
            </div>

            {/* Right Sidebar Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay:1, duration: 2}}
              className="bg-white border border-gray-100 shadow-md rounded-2xl p-6 h-fit sticky top-24"
            >
              <img
                src={course.image}
                alt={course.title}
                className="rounded-xl mb-5"
              />
              <p className="text-2xl font-bold text-gray-800 mb-3">
                ৳ {course.price || "Free"}
              </p>

            
              <button
                  onClick={handleEnroll}
                  disabled={!user || isEnrolled}
                  className={`w-full py-3 rounded-lg font-semibold transition ${
                    !user || isEnrolled
                      ? "bg-gray-400 text-gray-200 cursor-not-allowed opacity-70"
                      : "bg-[#11b2a2] text-white hover:bg-[#0e998d]"
                  }`}
                >
                  {isEnrolled ? "Enrolled" : "Enroll Now"}
                </button>
              

              {/* Optional custom message */}
              {!user && (
                <p className="text-red-500 text-sm mt-3 text-center">
                  Please log in to enroll in this course.
                </p>
              )}

              <div className="mt-6 text-sm text-gray-600">
                <p>📘 {course.lessons || "12 lessons"}</p>
                <p>👥 {course.studentsEnrolled || "1200+"} enrolled</p>
                <p>🗓 Lifetime Access</p>
              </div>
            </motion.div>
          </div>

         <div className='flex  justify-between'>
             {/* Back Button */}
          <div className="mt-10">
            <Link 
              to="/"
              className="inline-flex items-center gap-2 text-[#11b2a2] hover:text-[#0f9488] font-medium transition"
            >
              <ArrowLeft size={18} /> Back to Home
            </Link>
          </div>

              {/* right Button */}
          <div className="mt-10">
            <Link 
              to="/myEnrolledCourses"
              className="inline-flex items-center gap-2 text-[#11b2a2] hover:text-[#0f9488] font-medium transition"
            >
             Go to My Courses <ArrowRight size={18} /> 
            </Link>
          </div>
         </div>


        </div>
      </motion.div>
    </div>

        </div>
    );
};

export default CourseDetails;