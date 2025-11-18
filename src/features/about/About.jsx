import { BarChart3, BookOpen, GraduationCap, Users } from 'lucide-react';
import React from 'react';

const About = () => {
    return (
        <div>
            <div className="min-h-screen bg-gradient-to-br from-[#0a0a0ae4] to-[#458283] py-20 px-5 flex justify-center">
      <div className="max-w-6xl w-full">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            About <span className="text-[#11b2a2]">Our Platform</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto font-medium text-[#d2d0d0]">
            A modern solution for managing courses, instructors, and learning.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-[#c1bfbf31] border border-[#cbc8c83d]  backdrop-blur-xl shadow-xl rounded-3xl p-10 md:p-16 ">
          
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
            <GraduationCap className="text-[#11b2a2]" />
            Empowering Teaching & Learning
          </h2>

          <p className="text-[#c8c6c6] leading-relaxed text-lg">
            Our Course Management System provides an intuitive and powerful 
            platform for instructors to create, manage, and track their courses. 
            Whether you are running a small training program or a large education platform, 
            our system helps you organize everything efficiently.
          </p>

          {/* Highlights */}
          <div className="grid md:grid-cols-3 gap-8 mt-14">

            <div className="p-8 bg-white shadow-lg rounded-2xl border hover:shadow-2xl transition-all">
              <BookOpen className="w-10 h-10 text-[#11b2a2] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Create Courses Easily</h3>
              <p className="text-gray-600">
                Add course details, upload thumbnails, manage lessons, and publish instantly.
              </p>
            </div>

            <div className="p-8 bg-white shadow-lg rounded-2xl border hover:shadow-2xl transition-all">
              <Users className="w-10 h-10 text-[#11b2a2] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Manage Instructors</h3>
              <p className="text-gray-600">
                Assign instructors, monitor activity, and maintain course ownership easily.
              </p>
            </div>

            <div className="p-8 bg-white shadow-lg rounded-2xl border hover:shadow-2xl transition-all">
              <BarChart3 className="w-10 h-10 text-[#11b2a2] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Track Course Progress</h3>
              <p className="text-gray-600">
                Analyze enrollment, update course data, and monitor student engagement.
              </p>
            </div>

          </div>

          {/* Ending */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Built for Modern Education
            </h2>
            <p className="text-[#c8c6c6] text-lg max-w-2xl mx-auto">
              Our platform streamlines course creation and management, helping instructors 
              share their knowledge faster and students learn better — all in one place.
            </p>
          </div>

        </div>
      </div>
    </div>
        </div>
    );
};

export default About;